from fastapi import FastAPI, APIRouter, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pathlib import Path
import os
import logging
from datetime import datetime, timedelta
from typing import List, Optional
import random

# Import models and utilities
from models import (
    User, UserCreate, UserLogin, UserUpdate,
    ParkingSpot, Location, ParkingStatus,
    Report, ReportCreate, ReportVerify, ReportType,
    Notification, NotificationCreate, NotificationType,
    Achievement, UserAchievement,
    Subscription, SubscriptionCreate, SubscriptionPlan,
    PredictionRequest, PredictionResponse,
    AdminStats, Referral, UserRole, UserLevel
)
from auth import (
    hash_password, verify_password, create_access_token,
    get_current_user, get_current_active_user, get_admin_user
)
from database import (
    db, init_db, close_db,
    users_collection, parking_spots_collection, reports_collection,
    notifications_collection, achievements_collection, user_achievements_collection,
    subscriptions_collection, referrals_collection
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(title="Mawqif API", version="1.0.0")
api_router = APIRouter(prefix="/api")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===========================
# Authentication Routes
# ===========================

@api_router.post("/auth/register")
async def register(user_data: UserCreate):
    """Register a new user"""
    # Check if user already exists
    existing_user = await users_collection.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Hash password
    password_hash = hash_password(user_data.password)
    
    # Handle referral
    referred_by_user = None
    if user_data.referral_code:
        referred_by_user = await users_collection.find_one({"referral_code": user_data.referral_code})
    
    # Create user
    user = User(
        email=user_data.email,
        password_hash=password_hash,
        full_name=user_data.full_name,
        phone=user_data.phone,
        language=user_data.language,
        referred_by=referred_by_user["id"] if referred_by_user else None
    )
    
    await users_collection.insert_one(user.dict())
    
    # Award referral points
    if referred_by_user:
        await users_collection.update_one(
            {"id": referred_by_user["id"]},
            {"$inc": {"points": 50}}
        )
        # Create referral record
        referral = Referral(
            referrer_id=referred_by_user["id"],
            referred_id=user.id,
            completed=True
        )
        await referrals_collection.insert_one(referral.dict())
    
    # Create access token
    access_token = create_access_token(data={
        "user_id": user.id,
        "email": user.email,
        "role": user.role,
        "is_active": user.is_active
    })
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "full_name": user.full_name,
            "points": user.points,
            "level": user.level,
            "referral_code": user.referral_code
        }
    }

@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    """Login user"""
    user = await users_collection.find_one({"email": credentials.email})
    
    if not user or not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    if not user.get("is_active", True):
        raise HTTPException(status_code=400, detail="Account is inactive")
    
    # Create access token
    access_token = create_access_token(data={
        "user_id": user["id"],
        "email": user["email"],
        "role": user["role"],
        "is_active": user["is_active"]
    })
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "email": user["email"],
            "full_name": user["full_name"],
            "points": user["points"],
            "level": user["level"],
            "role": user["role"],
            "language": user.get("language", "ar"),
            "theme": user.get("theme", "light")
        }
    }

@api_router.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_active_user)):
    """Get current user info"""
    user = await users_collection.find_one({"id": current_user["user_id"]})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.pop("password_hash", None)
    user.pop("_id", None)
    return user

# ===========================
# User Routes
# ===========================

@api_router.put("/user/profile")
async def update_profile(
    update_data: UserUpdate,
    current_user: dict = Depends(get_current_active_user)
):
    """Update user profile"""
    update_fields = {k: v for k, v in update_data.dict().items() if v is not None}
    update_fields["updated_at"] = datetime.utcnow()
    
    await users_collection.update_one(
        {"id": current_user["user_id"]},
        {"$set": update_fields}
    )
    
    return {"message": "Profile updated successfully"}

@api_router.get("/user/stats")
async def get_user_stats(current_user: dict = Depends(get_current_active_user)):
    """Get user statistics"""
    user = await users_collection.find_one({"id": current_user["user_id"]})
    reports = await reports_collection.count_documents({"user_id": current_user["user_id"]})
    verified_reports = await reports_collection.count_documents({
        "user_id": current_user["user_id"],
        "verified": True
    })
    
    return {
        "points": user["points"],
        "level": user["level"],
        "total_reports": reports,
        "verified_reports": verified_reports,
        "trust_score": user.get("trust_score", 100.0),
        "badges": user.get("badges", [])
    }

@api_router.get("/user/leaderboard")
async def get_leaderboard():
    """Get top users leaderboard"""
    users = await users_collection.find(
        {"is_active": True}
    ).sort("points", -1).limit(50).to_list(50)
    
    leaderboard = []
    for idx, user in enumerate(users):
        leaderboard.append({
            "rank": idx + 1,
            "full_name": user["full_name"],
            "points": user["points"],
            "level": user["level"],
            "badges": user.get("badges", [])
        })
    
    return leaderboard

# ===========================
# Parking Spots Routes
# ===========================

@api_router.get("/parking/spots")
async def get_parking_spots(
    latitude: Optional[float] = None,
    longitude: Optional[float] = None,
    radius: Optional[float] = 5.0,  # km
    current_user: dict = Depends(get_current_active_user)
):
    """Get nearby parking spots"""
    # Mock data for Qatar locations
    mock_spots = [
        {
            "id": "spot_1",
            "location": {
                "latitude": 25.2854,
                "longitude": 51.5310,
                "address": "Souq Waqif",
                "area_name": "الدوحة",
                "landmark": "Souq Waqif"
            },
            "status": "available",
            "last_updated": datetime.utcnow().isoformat(),
            "verification_count": 3
        },
        {
            "id": "spot_2",
            "location": {
                "latitude": 25.3548,
                "longitude": 51.5310,
                "address": "Katara Cultural Village",
                "area_name": "الدوحة",
                "landmark": "Katara"
            },
            "status": "leaving_soon",
            "last_updated": datetime.utcnow().isoformat(),
            "leaving_time": (datetime.utcnow() + timedelta(minutes=5)).isoformat(),
            "verification_count": 2
        },
        {
            "id": "spot_3",
            "location": {
                "latitude": 25.3713,
                "longitude": 51.5227,
                "address": "The Pearl Qatar",
                "area_name": "الدوحة",
                "landmark": "The Pearl"
            },
            "status": "occupied",
            "last_updated": datetime.utcnow().isoformat(),
            "verification_count": 5
        },
        {
            "id": "spot_4",
            "location": {
                "latitude": 25.4092,
                "longitude": 51.4832,
                "address": "Lusail Boulevard",
                "area_name": "لوسيل",
                "landmark": "Lusail City"
            },
            "status": "available",
            "last_updated": datetime.utcnow().isoformat(),
            "verification_count": 1
        },
        {
            "id": "spot_5",
            "location": {
                "latitude": 25.2494,
                "longitude": 51.5393,
                "address": "Mall of Qatar",
                "area_name": "الريان",
                "landmark": "Mall of Qatar"
            },
            "status": "available",
            "last_updated": datetime.utcnow().isoformat(),
            "verification_count": 4
        }
    ]
    
    return mock_spots

@api_router.post("/parking/report")
async def create_report(
    report_data: ReportCreate,
    current_user: dict = Depends(get_current_active_user)
):
    """Create a new parking report"""
    # Create report
    report = Report(
        user_id=current_user["user_id"],
        location=report_data.location,
        report_type=report_data.report_type
    )
    
    # Set expiration based on report type
    if report_data.report_type == ReportType.LEAVING_SOON:
        report.expires_at = datetime.utcnow() + timedelta(minutes=5)
        points = 5
    elif report_data.report_type == ReportType.AVAILABLE_NOW:
        report.expires_at = datetime.utcnow() + timedelta(minutes=15)
        points = 10
    else:  # OCCUPIED
        report.expires_at = datetime.utcnow() + timedelta(minutes=30)
        points = 3
    
    await reports_collection.insert_one(report.dict())
    
    # Award points to user
    await users_collection.update_one(
        {"id": current_user["user_id"]},
        {
            "$inc": {"points": points, "total_reports": 1}
        }
    )
    
    # Check for level up
    user = await users_collection.find_one({"id": current_user["user_id"]})
    new_level = calculate_level(user["points"])
    if new_level != user["level"]:
        await users_collection.update_one(
            {"id": current_user["user_id"]},
            {"$set": {"level": new_level}}
        )
        # Send notification
        notification = Notification(
            user_id=current_user["user_id"],
            type=NotificationType.LEVEL_UP,
            title="مبروك! مستوى جديد",
            message=f"لقد وصلت إلى مستوى {new_level}!"
        )
        await notifications_collection.insert_one(notification.dict())
    
    return {
        "message": "Report created successfully",
        "points_awarded": points,
        "report_id": report.id
    }

@api_router.post("/parking/verify")
async def verify_report(
    verify_data: ReportVerify,
    current_user: dict = Depends(get_current_active_user)
):
    """Verify a parking report"""
    report = await reports_collection.find_one({"id": verify_data.report_id})
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    # Check if user already verified
    if current_user["user_id"] in report.get("verified_by", []):
        raise HTTPException(status_code=400, detail="Already verified this report")
    
    # Add verification
    await reports_collection.update_one(
        {"id": verify_data.report_id},
        {
            "$push": {"verified_by": current_user["user_id"]},
            "$set": {"verified": True}
        }
    )
    
    # Award points to reporter
    if verify_data.is_correct:
        await users_collection.update_one(
            {"id": report["user_id"]},
            {
                "$inc": {"points": 2, "verified_reports": 1},
                "$min": {"trust_score": 100.0}
            }
        )
    else:
        # Decrease trust score for false report
        await users_collection.update_one(
            {"id": report["user_id"]},
            {"$inc": {"trust_score": -5}}
        )
    
    return {"message": "Verification recorded"}

# ===========================
# AI Prediction Routes
# ===========================

@api_router.post("/ai/predict")
async def predict_availability(
    request: PredictionRequest,
    current_user: dict = Depends(get_current_active_user)
):
    """AI-powered parking availability prediction (Mock for now)"""
    # Mock AI response
    response = PredictionResponse(
        availability_score=random.randint(40, 90),
        suggested_areas=[
            {
                "name": "لوسيل",
                "distance": "3.2 كم",
                "availability": 85
            },
            {
                "name": "الخليج الغربي",
                "distance": "1.5 كم",
                "availability": 70
            }
        ],
        peak_times=["08:00-09:00", "17:00-19:00", "21:00-23:00"],
        recommendation="أفضل وقت للعثور على موقف هو بين الساعة 14:00-16:00",
        confidence=0.82
    )
    
    return response

# ===========================
# Notifications Routes
# ===========================

@api_router.get("/notifications")
async def get_notifications(
    current_user: dict = Depends(get_current_active_user),
    limit: int = 50
):
    """Get user notifications"""
    notifications = await notifications_collection.find(
        {"user_id": current_user["user_id"]}
    ).sort("created_at", -1).limit(limit).to_list(limit)
    
    for notif in notifications:
        notif.pop("_id", None)
    
    return notifications

@api_router.put("/notifications/{notification_id}/read")
async def mark_notification_read(
    notification_id: str,
    current_user: dict = Depends(get_current_active_user)
):
    """Mark notification as read"""
    await notifications_collection.update_one(
        {"id": notification_id, "user_id": current_user["user_id"]},
        {"$set": {"read": True}}
    )
    return {"message": "Notification marked as read"}

# ===========================
# Achievements Routes
# ===========================

@api_router.get("/achievements")
async def get_achievements():
    """Get all achievements"""
    achievements = await achievements_collection.find().to_list(100)
    for achievement in achievements:
        achievement.pop("_id", None)
    return achievements

@api_router.get("/user/achievements")
async def get_user_achievements(current_user: dict = Depends(get_current_active_user)):
    """Get user's unlocked achievements"""
    user_achievements = await user_achievements_collection.find(
        {"user_id": current_user["user_id"]}
    ).to_list(100)
    
    for ua in user_achievements:
        ua.pop("_id", None)
    
    return user_achievements

# ===========================
# Subscription Routes
# ===========================

@api_router.get("/subscriptions/plans")
async def get_subscription_plans():
    """Get available subscription plans"""
    plans = [
        {
            "plan": "free",
            "name_ar": "مجاني",
            "name_en": "Free",
            "price": 0,
            "features_ar": [
                "بحث أساسي عن المواقف",
                "الإبلاغ عن المواقف",
                "نظام النقاط"
            ],
            "features_en": [
                "Basic parking search",
                "Report parking spots",
                "Points system"
            ]
        },
        {
            "plan": "premium_monthly",
            "name_ar": "بريميوم شهري",
            "name_en": "Premium Monthly",
            "price": 29,
            "currency": "QAR",
            "features_ar": [
                "جميع ميزات المجاني",
                "توقعات الذكاء الاصطناعي",
                "إشعارات فورية",
                "بدون إعلانات",
                "أولوية في الدعم"
            ],
            "features_en": [
                "All free features",
                "AI predictions",
                "Real-time notifications",
                "Ad-free",
                "Priority support"
            ]
        },
        {
            "plan": "premium_yearly",
            "name_ar": "بريميوم سنوي",
            "name_en": "Premium Yearly",
            "price": 299,
            "currency": "QAR",
            "features_ar": [
                "جميع ميزات البريميوم الشهري",
                "خصم 2 شهر مجاناً"
            ],
            "features_en": [
                "All monthly premium features",
                "Save 2 months free"
            ]
        }
    ]
    return plans

@api_router.post("/subscriptions/subscribe")
async def create_subscription(
    subscription_data: SubscriptionCreate,
    current_user: dict = Depends(get_current_active_user)
):
    """Create a new subscription (Stripe integration placeholder)"""
    # Mock subscription creation
    subscription = Subscription(
        user_id=current_user["user_id"],
        plan=subscription_data.plan,
        status="active",
        current_period_end=datetime.utcnow() + timedelta(days=30)
    )
    
    await subscriptions_collection.insert_one(subscription.dict())
    
    return {
        "message": "Subscription created successfully (Mock)",
        "subscription_id": subscription.id,
        "note": "Add Stripe API keys to enable real payments"
    }

# ===========================
# Admin Routes
# ===========================

@api_router.get("/admin/stats")
async def get_admin_stats(admin_user: dict = Depends(get_admin_user)):
    """Get admin dashboard statistics"""
    total_users = await users_collection.count_documents({})
    active_today = await users_collection.count_documents({
        "updated_at": {"$gte": datetime.utcnow() - timedelta(days=1)}
    })
    total_reports = await reports_collection.count_documents({})
    verified_reports = await reports_collection.count_documents({"verified": True})
    premium_subs = await subscriptions_collection.count_documents({
        "status": "active",
        "plan": {"$ne": "free"}
    })
    
    # Calculate total points
    pipeline = [{"$group": {"_id": None, "total": {"$sum": "$points"}}}]
    result = await users_collection.aggregate(pipeline).to_list(1)
    total_points = result[0]["total"] if result else 0
    
    stats = AdminStats(
        total_users=total_users,
        active_users_today=active_today,
        total_reports=total_reports,
        verified_reports=verified_reports,
        total_parking_spots=5,  # Mock
        available_spots=3,  # Mock
        premium_subscribers=premium_subs,
        total_points_awarded=total_points
    )
    
    return stats

@api_router.get("/admin/users")
async def get_all_users(
    admin_user: dict = Depends(get_admin_user),
    skip: int = 0,
    limit: int = 50
):
    """Get all users (admin only)"""
    users = await users_collection.find().skip(skip).limit(limit).to_list(limit)
    for user in users:
        user.pop("_id", None)
        user.pop("password_hash", None)
    return users

@api_router.put("/admin/users/{user_id}/ban")
async def ban_user(
    user_id: str,
    admin_user: dict = Depends(get_admin_user)
):
    """Ban a user"""
    await users_collection.update_one(
        {"id": user_id},
        {"$set": {"is_active": False}}
    )
    return {"message": "User banned successfully"}

# ===========================
# Utility Functions
# ===========================

def calculate_level(points: int) -> str:
    """Calculate user level based on points"""
    if points < 100:
        return UserLevel.BRONZE
    elif points < 500:
        return UserLevel.SILVER
    elif points < 1500:
        return UserLevel.GOLD
    elif points < 5000:
        return UserLevel.PLATINUM
    else:
        return UserLevel.DIAMOND

# ===========================
# Include Router and Events
# ===========================

app.include_router(api_router)

@app.on_event("startup")
async def startup_event():
    await init_db()
    logger.info("Mawqif API started successfully")

@app.on_event("shutdown")
async def shutdown_event():
    await close_db()
    logger.info("Mawqif API shutting down")

@app.get("/")
async def root():
    return {
        "app": "Mawqif API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }
