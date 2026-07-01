from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

# Collections
users_collection = db.users
parking_spots_collection = db.parking_spots
reports_collection = db.reports
notifications_collection = db.notifications
achievements_collection = db.achievements
user_achievements_collection = db.user_achievements
subscriptions_collection = db.subscriptions
referrals_collection = db.referrals

async def init_db():
    """Initialize database with indexes"""
    # User indexes
    await users_collection.create_index("email", unique=True)
    await users_collection.create_index("referral_code", unique=True)
    await users_collection.create_index("google_id")
    
    # Parking spots indexes
    await parking_spots_collection.create_index([("location.latitude", 1), ("location.longitude", 1)])
    await parking_spots_collection.create_index("status")
    
    # Reports indexes
    await reports_collection.create_index("user_id")
    await reports_collection.create_index("timestamp")
    await reports_collection.create_index("expired")
    
    # Notifications indexes
    await notifications_collection.create_index("user_id")
    await notifications_collection.create_index("read")
    
    print("Database indexes created successfully")

async def close_db():
    """Close database connection"""
    client.close()
