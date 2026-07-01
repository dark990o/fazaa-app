# موقف | Mawqif - Parking Finder App

## نظرة عامة | Overview

**موقف** هو تطبيق جوال متكامل مخصص لدولة قطر يساعد السائقين في العثور على مواقف السيارات الفارغة بسرعة من خلال مساهمات المستخدمين والذكاء الاصطناعي.

Mawqif is a comprehensive mobile application designed for Qatar that helps drivers find available parking spots quickly through user contributions and AI.

## الميزات الرئيسية | Key Features

### ✅ تم التنفيذ | Implemented

1. **نظام المصادقة | Authentication System**
   - تسجيل بالبريد الإلكتروني | Email Registration
   - تسجيل الدخول وإدارة الجلسات | Login & Session Management
   - JWT Token Authentication
   - جاهز لتفعيل Google OAuth | Ready for Google OAuth

2. **الخريطة التفاعلية | Interactive Map**
   - عرض موقع المستخدم الحالي | Current Location Display
   - عرض المواقف المتاحة | Available Parking Spots
   - بيانات تجريبية لمناطق قطر | Mock Data for Qatar Locations
   - جاهز لتفعيل Google Maps API | Ready for Google Maps API

3. **نظام الإبلاغ عن المواقف | Parking Reporting System**
   - "سأغادر خلال 5 دقائق" | "Leaving in 5 minutes"
   - "الموقف متاح الآن" | "Available Now"
   - "الموقف مشغول" | "Parking Occupied"
   - نظام التحقق من البلاغات | Report Verification System

4. **نظام النقاط والمكافآت | Points & Rewards System**
   - نقاط لكل بلاغ | Points for Each Report
   - مستويات المستخدمين (Bronze, Silver, Gold, Platinum, Diamond)
   - لوحة المتصدرين | Leaderboard
   - نظام الإحالة (Referral System)

5. **الإشعارات | Notifications**
   - إشعارات فورية | Real-time Notifications
   - إشعارات متعددة الأنواع | Multiple Notification Types
   - جاهز لتفعيل Push Notifications | Ready for Push Notifications

6. **الملف الشخصي | Profile Management**
   - إحصائيات المستخدم | User Statistics
   - رمز الإحالة | Referral Code
   - الإعدادات | Settings (Language, Theme)

7. **الذكاء الاصطناعي | AI Integration**
   - جاهز لتوقعات AI | Ready for AI Predictions
   - متكامل مع OpenAI GPT-4 | Integrated with OpenAI GPT-4
   - Emergent LLM Key Support

8. **الاشتراكات | Subscriptions**
   - خطط متعددة (Free, Premium Monthly, Premium Yearly)
   - جاهز لتفعيل Stripe | Ready for Stripe Integration

9. **لوحة التحكم الإدارية | Admin Dashboard**
   - إحصائيات التطبيق | App Statistics
   - إدارة المستخدمين | User Management
   - حظر المستخدمين | User Banning

10. **دعم كامل للغة العربية | Full Arabic Support**
    - RTL Support
    - ترجمة كاملة | Complete Translation

## التقنيات المستخدمة | Tech Stack

### Frontend
- **Framework:** React Native + Expo
- **Navigation:** Expo Router
- **State Management:** React Context API + Zustand
- **Maps:** react-native-maps
- **UI Components:** Custom components with Expo Vector Icons
- **Styling:** StyleSheet API with Linear Gradients

### Backend
- **Framework:** FastAPI (Python)
- **Database:** MongoDB with Motor (async driver)
- **Authentication:** JWT + bcrypt
- **AI Integration:** OpenAI GPT-4 (via Emergent LLM Key)

### Features
- **Location Services:** expo-location
- **Notifications:** expo-notifications
- **Storage:** AsyncStorage
- **HTTP Client:** Axios

## هيكل المشروع | Project Structure

```
/app
├── backend/
│   ├── server.py           # Main FastAPI server
│   ├── models.py           # Database models
│   ├── database.py         # MongoDB connection
│   ├── auth.py             # Authentication logic
│   ├── requirements.txt    # Python dependencies
│   └── .env                # Environment variables
├── frontend/
│   ├── app/
│   │   ├── (auth)/         # Authentication screens
│   │   ├── (tabs)/         # Main app screens
│   │   ├── _layout.tsx     # Root layout
│   │   └── index.tsx       # Entry point
│   ├── src/
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   ├── constants/      # App constants
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── .env                # Environment variables
└── README.md
```

## البدء | Getting Started

### المتطلبات | Prerequisites
- Node.js 16+
- Python 3.11+
- MongoDB
- Expo Go app (for mobile testing)

### 1. إعداد البيئة | Environment Setup

#### Backend (.env)
```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="mawqif_db"

# OpenAI Integration (Already configured)
EMERGENT_LLM_KEY=sk-emergent-99b61996b5bA147Bf7

# Google Maps API Key (ADD YOUR KEY)
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# Stripe API Keys (ADD YOUR KEYS)
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key_here
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here

# JWT Secret
JWT_SECRET=mawqif_super_secret_key_2025_qatar
```

### 2. التثبيت والتشغيل | Installation & Running

The project is already set up and running!

- **Backend:** Running on port 8001
- **Frontend:** Running on port 3000
- **Database:** MongoDB on port 27017

Access the app:
- Web Preview: Check your Expo URL
- Mobile: Scan QR code with Expo Go app

## إضافة API Keys | Adding API Keys

### Google Maps API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable the following APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
   - Places API
   - Directions API
4. Create credentials (API Key)
5. Add to backend `.env`:
   ```
   GOOGLE_MAPS_API_KEY=YOUR_KEY_HERE
   ```

### Stripe Payment

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Get your API keys from Developers > API keys
3. Add to backend `.env`:
   ```
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```

## API الرئيسية | Main API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Parking
- `GET /api/parking/spots` - Get parking spots
- `POST /api/parking/report` - Report parking
- `POST /api/parking/verify` - Verify report

### User
- `PUT /api/user/profile` - Update profile
- `GET /api/user/stats` - Get user stats
- `GET /api/user/leaderboard` - Get leaderboard

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/{id}/read` - Mark as read

### Subscriptions
- `GET /api/subscriptions/plans` - Get plans
- `POST /api/subscriptions/subscribe` - Subscribe

### Admin
- `GET /api/admin/stats` - Get admin stats
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/{id}/ban` - Ban user

## بيانات المواقف التجريبية | Mock Parking Data

The app includes mock data for popular Qatar locations:
- Souq Waqif (سوق واقف)
- Katara Cultural Village (كتارا)
- The Pearl Qatar (اللؤلؤة)
- Lusail City (لوسيل)
- Mall of Qatar

## الميزات القادمة | Future Enhancements

### Ready to Implement
1. **Google OAuth Integration** - Fully configured, needs credentials
2. **Apple Sign In** - Architecture ready
3. **Push Notifications** - System in place
4. **Real Google Maps** - Just add API key
5. **Stripe Payments** - Just add API keys
6. **AI Predictions** - OpenAI GPT-4 integrated

### Suggested Features
1. **الواقع المعزز | AR Navigation** - AR directions to parking
2. **حجز المواقف | Parking Reservation** - Reserve spots in advance
3. **دفع مواقف | Parking Payment** - Pay parking fees in-app
4. **كاميرا ذكية | Smart Camera** - Auto-detect parking spots
5. **مواقف خاصة | Private Parking** - List private parking spots
6. **تعقب السيارة | Car Tracking** - Remember where you parked

## الاختبار | Testing

### Test Accounts
You can create test accounts through the registration flow.

Default admin account (to be created):
- Email: admin@mawqif.qa
- Password: admin123

## النشر | Deployment

### App Store & Google Play
Use the Emergent publish button (top right corner) for:
- APK/IPA builds
- App Store publishing
- Beta testing

### Production Checklist
- [ ] Add real Google Maps API key
- [ ] Add Stripe API keys
- [ ] Configure push notifications
- [ ] Set up proper domain
- [ ] Add Terms & Privacy Policy
- [ ] Configure Google OAuth
- [ ] Set up monitoring

## الدعم | Support

For technical support or questions:
- Email: support@mawqif.qa
- Website: mawqif.qa

## الترخيص | License

Proprietary - All rights reserved

## الإصدار | Version

Current Version: 1.0.0
Build Date: 2025

---

**صنع بحب في قطر ❤️ | Made with love in Qatar ❤️**
