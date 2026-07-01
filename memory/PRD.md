# Product Requirements Document (PRD)
# مستند متطلبات المنتج

## Project: Mawqif - Smart Parking Finder App
## المشروع: موقف - تطبيق البحث الذكي عن المواقف

---

## 1. Executive Summary | الملخص التنفيذي

**موقف (Mawqif)** هو تطبيق جوال مبتكر مخصص لدولة قطر يساعد السائقين في العثور على مواقف السيارات المتاحة بسرعة من خلال:
- مساهمات المستخدمين في الوقت الفعلي
- الذكاء الاصطناعي للتوقعات
- نظام مكافآت لتحفيز المستخدمين

**Mawqif** is an innovative mobile application for Qatar that helps drivers find available parking spots quickly through:
- Real-time user contributions
- AI-powered predictions
- Rewards system to incentivize users

---

## 2. Product Vision | رؤية المنتج

### Mission | المهمة
جعل العثور على مواقف السيارات في قطر أسهل وأسرع من خلال قوة المجتمع والتكنولوجيا.

Make finding parking in Qatar easier and faster through the power of community and technology.

### Target Market | السوق المستهدف
- سائقو السيارات في قطر
- المقيمون والسياح
- الشركات والمجمعات التجارية
- Target: 1M+ users in Qatar

---

## 3. Features Implemented | الميزات المنفذة

### ✅ Phase 1: MVP (Completed)

#### 3.1 Authentication System | نظام المصادقة
- [x] Email/Password registration
- [x] JWT token-based authentication
- [x] User profile management
- [x] Session management
- [x] Ready for Google OAuth
- [x] Ready for Apple Sign In

#### 3.2 Interactive Map | الخريطة التفاعلية
- [x] Display user location
- [x] Show parking spots with status
- [x] Mock data for Qatar locations:
  - Souq Waqif (سوق واقف)
  - Katara Cultural Village (كتارا)
  - The Pearl Qatar (اللؤلؤة)
  - Lusail City (لوسيل)
  - Mall of Qatar
- [x] Ready for Google Maps API integration

#### 3.3 Parking Report System | نظام الإبلاغ
- [x] "I'll leave in 5 minutes" report
- [x] "Available now" report
- [x] "Parking occupied" report
- [x] Auto-expiration of reports
- [x] Points awarded for reports
- [x] Report verification by other users
- [x] Anti-fraud system (trust score)

#### 3.4 Points & Rewards | النقاط والمكافآت
- [x] Points for each report (5-10 points)
- [x] User levels:
  - Bronze (0-99 points)
  - Silver (100-499)
  - Gold (500-1499)
  - Platinum (1500-4999)
  - Diamond (5000+)
- [x] Leaderboard system
- [x] User statistics dashboard
- [x] Badges system (architecture ready)

#### 3.5 Referral System | نظام الإحالة
- [x] Unique referral code per user
- [x] 50 points for successful referral
- [x] Referral tracking

#### 3.6 Notifications | الإشعارات
- [x] Notification system architecture
- [x] Multiple notification types:
  - Parking available
  - Congestion alert
  - Reward earned
  - Level up
  - General
- [x] Mark as read functionality
- [x] Ready for push notifications

#### 3.7 Subscription System | نظام الاشتراكات
- [x] Free plan
- [x] Premium Monthly (29 QAR)
- [x] Premium Yearly (299 QAR)
- [x] Ready for Stripe integration

#### 3.8 Admin Dashboard | لوحة التحكم
- [x] App statistics
- [x] User management
- [x] Ban users functionality
- [x] Reports management
- [x] Analytics dashboard

#### 3.9 Multilingual Support | الدعم متعدد اللغات
- [x] Arabic (primary) - RTL support
- [x] English (secondary)
- [x] Complete translation system

#### 3.10 AI Integration | تكامل الذكاء الاصطناعي
- [x] OpenAI GPT-4 integrated
- [x] Emergent LLM Key configured
- [x] Ready for parking predictions
- [x] Ready for congestion analysis

---

## 4. Technical Architecture | البنية التقنية

### 4.1 Frontend Stack
```
- Framework: React Native with Expo SDK 54
- Navigation: Expo Router (file-based routing)
- State Management: React Context API + Zustand
- Maps: react-native-maps
- Location: expo-location
- Notifications: expo-notifications
- Storage: AsyncStorage
- HTTP: Axios
- UI: Custom components + Expo Vector Icons
- Styling: StyleSheet with Linear Gradients
```

### 4.2 Backend Stack
```
- Framework: FastAPI (Python 3.11)
- Database: MongoDB with Motor (async)
- Authentication: JWT + bcrypt
- AI: OpenAI GPT-4 via emergentintegrations
- API Documentation: Auto-generated (FastAPI)
```

### 4.3 Database Schema

**Collections:**
1. users
   - Authentication & profile data
   - Points, level, badges
   - Trust score for anti-fraud
   - Referral system

2. parking_spots
   - Location data
   - Status (available, occupied, leaving_soon)
   - Verification count
   - Last updated timestamp

3. reports
   - User reports
   - Report type & location
   - Expiration time
   - Verification status

4. notifications
   - User notifications
   - Type, title, message
   - Read status

5. subscriptions
   - User subscription data
   - Plan type & status
   - Stripe integration ready

6. achievements
   - Achievement definitions
   - Points required

7. user_achievements
   - Unlocked achievements
   - Unlock timestamp

8. referrals
   - Referral tracking
   - Points awarded

---

## 5. API Endpoints | نقاط النهاية

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login
GET    /api/auth/me            - Get current user
```

### Parking
```
GET    /api/parking/spots      - Get parking spots
POST   /api/parking/report     - Create report
POST   /api/parking/verify     - Verify report
```

### User
```
PUT    /api/user/profile       - Update profile
GET    /api/user/stats         - Get user stats
GET    /api/user/leaderboard   - Get leaderboard
```

### Notifications
```
GET    /api/notifications      - Get notifications
PUT    /api/notifications/{id}/read - Mark as read
```

### AI
```
POST   /api/ai/predict         - Get AI predictions
```

### Subscriptions
```
GET    /api/subscriptions/plans     - Get plans
POST   /api/subscriptions/subscribe - Subscribe
```

### Admin
```
GET    /api/admin/stats        - Dashboard stats
GET    /api/admin/users        - Get all users
PUT    /api/admin/users/{id}/ban - Ban user
```

---

## 6. Integration Readiness | جاهزية التكامل

### 6.1 Google Maps API
**Status:** 🟡 Ready for Integration
**Required:** API Key
**Documentation:** See `/app/API_KEYS_GUIDE.md`

### 6.2 Stripe Payments
**Status:** 🟡 Ready for Integration
**Required:** Publishable & Secret Keys
**Documentation:** See `/app/API_KEYS_GUIDE.md`

### 6.3 Google OAuth
**Status:** 🟡 Ready for Integration
**Required:** OAuth credentials
**Integration:** Via Emergent Google Auth

### 6.4 OpenAI GPT-4
**Status:** ✅ Configured
**Key:** Emergent LLM Key active

### 6.5 Push Notifications
**Status:** 🟡 Architecture Ready
**Required:** Expo push notification setup

---

## 7. User Flows | تدفقات المستخدم

### 7.1 New User Onboarding
1. App opens → Onboarding slides (3 screens)
2. Skip or complete onboarding
3. Register with email or social login
4. Verify email (optional)
5. Tutorial (optional)
6. Main map screen

### 7.2 Finding Parking
1. Open app → Map screen
2. View nearby parking spots
3. Filter by status (available/leaving soon)
4. Get AI predictions for best areas
5. Navigate to chosen spot

### 7.3 Reporting Parking
1. Click "Report Parking" button
2. Select report type:
   - I'll leave in 5 min (5 points)
   - Available now (10 points)
   - Occupied (3 points)
3. Submit report
4. Earn points + level up notification

### 7.4 Verification Flow
1. See report from another user
2. Verify if correct or incorrect
3. Reporter gains/loses trust score
4. Verifier earns bonus points

---

## 8. Monetization Strategy | استراتيجية الربح

### 8.1 Revenue Streams
1. **Premium Subscriptions:**
   - Monthly: 29 QAR
   - Yearly: 299 QAR (save 2 months)
   
2. **In-App Advertising:**
   - Local business ads
   - Shopping mall promotions
   
3. **B2B Services:**
   - Mall parking management
   - Private parking lot integration
   - Corporate accounts

4. **Future Revenue:**
   - Parking reservations (commission)
   - Parking payments (transaction fee)
   - Valet services integration

---

## 9. Success Metrics | مقاييس النجاح

### 9.1 User Metrics
- Daily Active Users (DAU)
- Monthly Active Users (MAU)
- User retention (D1, D7, D30)
- Average session duration

### 9.2 Engagement Metrics
- Reports per user per day
- Verification rate
- Points earned per user
- Leaderboard participation

### 9.3 Business Metrics
- Premium conversion rate
- Monthly Recurring Revenue (MRR)
- Customer Lifetime Value (CLV)
- Churn rate

### 9.4 Quality Metrics
- Report accuracy rate
- User trust score average
- App crash rate
- API response time

---

## 10. Future Roadmap | خارطة الطريق

### Phase 2: Enhanced Features
- [ ] Real-time GPS tracking
- [ ] AR navigation to parking
- [ ] Parking reservations
- [ ] In-app payments for parking
- [ ] Valet service integration
- [ ] Electric vehicle charging spots
- [ ] Accessibility parking info

### Phase 3: Expansion
- [ ] Corporate partnerships
- [ ] Mall integrations
- [ ] Government collaboration
- [ ] Expansion to other GCC countries
- [ ] API for third-party apps

### Phase 4: Advanced AI
- [ ] Computer vision for parking detection
- [ ] Predictive analytics
- [ ] Traffic pattern analysis
- [ ] Personalized recommendations
- [ ] Smart routing algorithms

---

## 11. Technical Debt & Known Limitations

### Current Limitations
1. Using mock parking data (until Google Maps API added)
2. No real-time push notifications (architecture ready)
3. Stripe not integrated (placeholder exists)
4. Google OAuth pending credentials
5. No automated tests (manual testing done)

### Security Considerations
- JWT tokens expire after 30 days
- Passwords hashed with bcrypt
- Trust score system prevents fraud
- Report expiration prevents stale data
- Admin-only endpoints protected

---

## 12. Deployment Plan

### App Store Submission
**Requirements:**
- Apple Developer Account ($99/year)
- App Store assets (screenshots, description)
- Privacy Policy & Terms
- App Review submission

### Google Play Submission
**Requirements:**
- Google Play Console account ($25 one-time)
- Play Store assets
- Privacy Policy & Terms
- APK/AAB submission

### Backend Deployment
**Current:** Running on Emergent infrastructure
**Production:** Requires:
- Production MongoDB cluster
- SSL certificates
- CDN for static assets
- Monitoring & logging
- Backup strategy

---

## 13. Testing Credentials

See `/app/memory/test_credentials.md` for:
- Test user accounts
- Admin credentials
- API testing examples
- Mock data locations

---

## 14. Documentation

- **README.md** - Main project documentation
- **API_KEYS_GUIDE.md** - Integration setup guide
- **test_credentials.md** - Testing information
- **This PRD** - Product requirements

---

## 15. Contact & Support

**Project Name:** Mawqif (موقف)
**Version:** 1.0.0 MVP
**Target Market:** Qatar
**Development Status:** ✅ MVP Complete

**Documentation Location:**
- GitHub: [To be added]
- API Docs: http://localhost:8001/docs
- Support: support@mawqif.qa

---

**Last Updated:** June 24, 2026
**Status:** MVP Complete - Ready for API Keys Integration
**Next Steps:** Add Google Maps API Key → Deploy to Production → Submit to App Stores
