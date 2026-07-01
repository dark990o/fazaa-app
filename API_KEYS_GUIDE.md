# API Keys Configuration Guide

This file contains instructions for adding required API keys to enable full functionality.

## ❌ Missing API Keys

### 1. Google Maps API Key
**Status:** ❌ Not Configured
**Required for:** 
- Interactive map display
- Location search
- Navigation
- Places autocomplete

**How to get:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable these APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
   - Places API
   - Directions API
4. Create credentials (API Key)
5. Add restrictions (optional but recommended)

**Where to add:**
```bash
# File: /app/backend/.env
GOOGLE_MAPS_API_KEY=YOUR_KEY_HERE
```

**Pricing:** Free tier includes $200/month credit

---

### 2. Stripe API Keys
**Status:** ❌ Not Configured
**Required for:**
- Premium subscriptions
- Payment processing
- Billing management

**How to get:**
1. Sign up at [Stripe](https://stripe.com)
2. Go to Developers > API keys
3. Copy both Publishable and Secret keys
4. Use test keys for development

**Where to add:**
```bash
# File: /app/backend/.env
STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_KEY_HERE
STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
```

**Pricing:** 2.9% + $0.30 per successful transaction

---

### 3. Google OAuth Credentials (Optional)
**Status:** ❌ Not Configured
**Required for:**
- Google login functionality

**How to get:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to APIs & Services > Credentials
3. Create OAuth 2.0 Client ID
4. Configure consent screen
5. Add authorized redirect URIs

**Where to add:**
Will be integrated via Emergent Google Auth Integration when ready

---

### 4. Apple Sign In (Optional)
**Status:** ❌ Not Configured
**Required for:**
- Apple login functionality (required for iOS App Store)

**How to get:**
1. Join Apple Developer Program ($99/year)
2. Configure Sign in with Apple in your Apple Developer account
3. Create Service ID and Key

**Note:** Required only when publishing to iOS App Store

---

## ✅ Already Configured

### Emergent LLM Key
**Status:** ✅ Configured
**Used for:** AI-powered parking predictions with OpenAI GPT-4

```bash
EMERGENT_LLM_KEY=sk-emergent-99b61996b5bA147Bf7
```

---

## Priority Order

1. **High Priority (For MVP):**
   - Google Maps API Key

2. **Medium Priority (For Launch):**
   - Stripe API Keys
   - Google OAuth

3. **Low Priority (For iOS):**
   - Apple Sign In

---

## Testing Without API Keys

The app is fully functional without external API keys:
- ✅ Mock parking data for Qatar locations
- ✅ Basic map view (without Google Maps)
- ✅ All core features work
- ✅ User authentication and management
- ✅ Points and rewards system
- ✅ Notifications

Simply add the API keys when you're ready to go to production!

---

## After Adding Keys

1. Restart backend server:
```bash
sudo supervisorctl restart backend
```

2. Restart frontend:
```bash
sudo supervisorctl restart expo
```

3. Test the new features!

---

## Support

If you need help getting API keys:
- Check the main README.md
- Review integration documentation
- Contact support
