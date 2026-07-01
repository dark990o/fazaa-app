from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List, Dict
from datetime import datetime
from enum import Enum
import uuid

# Enums
class UserRole(str, Enum):
    USER = "user"
    ADMIN = "admin"

class UserLevel(str, Enum):
    BRONZE = "bronze"
    SILVER = "silver"
    GOLD = "gold"
    PLATINUM = "platinum"
    DIAMOND = "diamond"

class ReportType(str, Enum):
    LEAVING_SOON = "leaving_soon"  # سأغادر خلال 5 دقائق
    AVAILABLE_NOW = "available_now"  # الموقف متاح الآن
    OCCUPIED = "occupied"  # الموقف مشغول

class ParkingStatus(str, Enum):
    AVAILABLE = "available"
    OCCUPIED = "occupied"
    LEAVING_SOON = "leaving_soon"

class NotificationType(str, Enum):
    PARKING_AVAILABLE = "parking_available"
    CONGESTION_ALERT = "congestion_alert"
    REWARD_EARNED = "reward_earned"
    LEVEL_UP = "level_up"
    GENERAL = "general"

class SubscriptionPlan(str, Enum):
    FREE = "free"
    PREMIUM_MONTHLY = "premium_monthly"
    PREMIUM_YEARLY = "premium_yearly"

# User Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password_hash: str
    full_name: str
    phone: Optional[str] = None
    role: UserRole = UserRole.USER
    points: int = 0
    level: UserLevel = UserLevel.BRONZE
    referral_code: str = Field(default_factory=lambda: str(uuid.uuid4())[:8].upper())
    referred_by: Optional[str] = None
    profile_image: Optional[str] = None  # base64
    language: str = "ar"  # ar or en
    theme: str = "light"  # light or dark
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    is_active: bool = True
    google_id: Optional[str] = None
    badges: List[str] = []
    total_reports: int = 0
    verified_reports: int = 0
    trust_score: float = 100.0  # Anti-fraud score

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    phone: Optional[str] = None
    referral_code: Optional[str] = None
    language: str = "ar"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    profile_image: Optional[str] = None
    language: Optional[str] = None
    theme: Optional[str] = None

# Parking Spot Models
class Location(BaseModel):
    latitude: float
    longitude: float
    address: str
    area_name: str  # e.g., "الدوحة", "لوسيل"
    landmark: Optional[str] = None  # e.g., "Mall of Qatar"

class ParkingSpot(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    location: Location
    status: ParkingStatus = ParkingStatus.AVAILABLE
    reported_by: Optional[str] = None  # user_id
    last_updated: datetime = Field(default_factory=datetime.utcnow)
    leaving_time: Optional[datetime] = None  # When user will leave
    verification_count: int = 0
    reports_count: int = 0
    ai_confidence: float = 0.0  # AI prediction confidence

# Report Models
class Report(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    spot_id: Optional[str] = None
    location: Location
    report_type: ReportType
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    verified: bool = False
    verified_by: List[str] = []  # List of user_ids who verified
    expired: bool = False
    expires_at: Optional[datetime] = None
    points_awarded: int = 0

class ReportCreate(BaseModel):
    location: Location
    report_type: ReportType

class ReportVerify(BaseModel):
    report_id: str
    is_correct: bool

# Notification Models
class Notification(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    type: NotificationType
    title: str
    message: str
    data: Optional[Dict] = None
    read: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class NotificationCreate(BaseModel):
    user_id: str
    type: NotificationType
    title: str
    message: str
    data: Optional[Dict] = None

# Achievement Models
class Achievement(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name_ar: str
    name_en: str
    description_ar: str
    description_en: str
    icon: str
    points_required: int
    badge_image: Optional[str] = None

class UserAchievement(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    achievement_id: str
    unlocked_at: datetime = Field(default_factory=datetime.utcnow)

# Subscription Models
class Subscription(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    plan: SubscriptionPlan
    status: str = "active"  # active, cancelled, expired
    stripe_subscription_id: Optional[str] = None
    stripe_customer_id: Optional[str] = None
    current_period_start: datetime = Field(default_factory=datetime.utcnow)
    current_period_end: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class SubscriptionCreate(BaseModel):
    plan: SubscriptionPlan
    payment_method_id: Optional[str] = None

# AI Prediction Models
class PredictionRequest(BaseModel):
    location: Location
    time_of_day: Optional[str] = None
    day_of_week: Optional[str] = None

class PredictionResponse(BaseModel):
    availability_score: float  # 0-100
    suggested_areas: List[Dict]
    peak_times: List[str]
    recommendation: str
    confidence: float

# Admin Models
class AdminStats(BaseModel):
    total_users: int
    active_users_today: int
    total_reports: int
    verified_reports: int
    total_parking_spots: int
    available_spots: int
    premium_subscribers: int
    total_points_awarded: int

# Referral Models
class Referral(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    referrer_id: str
    referred_id: str
    points_awarded: int = 50
    created_at: datetime = Field(default_factory=datetime.utcnow)
    completed: bool = False
