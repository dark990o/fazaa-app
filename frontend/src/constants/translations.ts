export const translations = {
  ar: {
    // Auth
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    confirmPassword: 'تأكيد كلمة المرور',
    forgotPassword: 'نسيت كلمة المرور؟',
    alreadyHaveAccount: 'لديك حساب بالفعل؟',
    dontHaveAccount: 'ليس لديك حساب؟',
    loginWithGoogle: 'تسجيل الدخول بواسطة Google',
    
    // Navigation
    home: 'الخريطة',
    notifications: 'الإشعارات',
    rewards: 'المكافآت',
    profile: 'الملف الشخصي',
    
    // Map
    findParking: 'البحث عن موقف',
    nearbyParking: 'المواقف القريبة',
    available: 'متاح',
    occupied: 'مشغول',
    leavingSoon: 'سيغادر قريباً',
    
    // Report
    reportParking: 'الإبلاغ عن موقف',
    leavingIn5: 'سأغادر خلال 5 دقائق',
    availableNow: 'الموقف متاح الآن',
    parkingOccupied: 'الموقف مشغول',
    
    // Profile
    points: 'النقاط',
    level: 'المستوى',
    settings: 'الإعدادات',
    language: 'اللغة',
    theme: 'المظهر',
    logout: 'تسجيل الخروج',
    
    // Rewards
    leaderboard: 'لوحة المتصدرين',
    myAchievements: 'إنجازاتي',
    totalPoints: 'إجمالي النقاط',
    
    // Common
    save: 'حفظ',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    delete: 'حذف',
    edit: 'تعديل',
    back: 'رجوع',
    next: 'التالي',
    loading: 'جاري التحميل...',
    error: 'حدث خطأ',
    success: 'تم بنجاح',
    
    // Onboarding
    welcomeTitle: 'مرحباً بك في موقف',
    welcomeDesc: 'اعثر على موقف سيارتك بسهولة في قطر',
    feature1Title: 'خرائط ذكية',
    feature1Desc: 'اعثر على المواقف المتاحة بالقرب منك',
    feature2Title: 'مكافآت ونقاط',
    feature2Desc: 'احصل على نقاط عند الإبلاغ عن المواقف',
    feature3Title: 'ذكاء اصطناعي',
    feature3Desc: 'توقعات ذكية لأفضل أوقات المواقف',
    getStarted: 'ابدأ الآن',
    skip: 'تخطي',
  },
  en: {
    // Auth
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    fullName: 'Full Name',
    phone: 'Phone Number',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot Password?',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    loginWithGoogle: 'Login with Google',
    
    // Navigation
    home: 'Map',
    notifications: 'Notifications',
    rewards: 'Rewards',
    profile: 'Profile',
    
    // Map
    findParking: 'Find Parking',
    nearbyParking: 'Nearby Parking',
    available: 'Available',
    occupied: 'Occupied',
    leavingSoon: 'Leaving Soon',
    
    // Report
    reportParking: 'Report Parking',
    leavingIn5: "I'll leave in 5 minutes",
    availableNow: 'Available Now',
    parkingOccupied: 'Parking Occupied',
    
    // Profile
    points: 'Points',
    level: 'Level',
    settings: 'Settings',
    language: 'Language',
    theme: 'Theme',
    logout: 'Logout',
    
    // Rewards
    leaderboard: 'Leaderboard',
    myAchievements: 'My Achievements',
    totalPoints: 'Total Points',
    
    // Common
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    delete: 'Delete',
    edit: 'Edit',
    back: 'Back',
    next: 'Next',
    loading: 'Loading...',
    error: 'An error occurred',
    success: 'Success',
    
    // Onboarding
    welcomeTitle: 'Welcome to Mawqif',
    welcomeDesc: 'Find parking spots easily in Qatar',
    feature1Title: 'Smart Maps',
    feature1Desc: 'Find available parking near you',
    feature2Title: 'Rewards & Points',
    feature2Desc: 'Earn points by reporting parking',
    feature3Title: 'AI Predictions',
    feature3Desc: 'Smart predictions for best parking times',
    getStarted: 'Get Started',
    skip: 'Skip',
  }
};

export const getTranslation = (key: string, language: string = 'ar') => {
  const lang = language as 'ar' | 'en';
  return translations[lang][key] || key;
};
