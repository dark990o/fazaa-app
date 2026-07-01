import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  I18nManager,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as storage from '@/src/utils/storage';

const { width, height } = Dimensions.get('window');

const onboardingData = [
  {
    icon: 'map-outline',
    titleAr: 'خرائط ذكية',
    titleEn: 'Smart Maps',
    descAr: 'اعثر على المواقف المتاحة بالقرب منك بسهولة',
    descEn: 'Find available parking spots near you easily',
  },
  {
    icon: 'trophy-outline',
    titleAr: 'مكافآت ونقاط',
    titleEn: 'Rewards & Points',
    descAr: 'احصل على نقاط عند الإبلاغ عن المواقف ومساعدة الآخرين',
    descEn: 'Earn points by reporting parking and helping others',
  },
  {
    icon: 'sparkles-outline',
    titleAr: 'ذكاء اصطناعي',
    titleEn: 'AI Predictions',
    descAr: 'توقعات ذكية لأفضل أوقات وأماكن المواقف',
    descEn: 'Smart predictions for best parking times and locations',
  },
];

export default function Index() {
  const router = useRouter();
  const { isLoading, token } = useAuth();
  const [currentPage, setCurrentPage] = useState(0);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  useEffect(() => {
    checkOnboarding();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      if (token) {
        router.replace('/(tabs)/map');
      } else if (hasSeenOnboarding) {
        router.replace('/(auth)/login');
      }
    }
  }, [isLoading, token, hasSeenOnboarding]);

  const checkOnboarding = async () => {
    const seen = await storage.getItem('onboarding_seen');
    setHasSeenOnboarding(seen === 'true');
  };

  const handleSkip = async () => {
    await storage.setItem('onboarding_seen', 'true');
    router.replace('/(auth)/login');
  };

  const handleNext = () => {
    if (currentPage < onboardingData.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      handleSkip();
    }
  };

  if (isLoading || (token && !isLoading) || hasSeenOnboarding) {
    return null;
  }

  const current = onboardingData[currentPage];
  const isRTL = I18nManager.isRTL;

  return (
    <LinearGradient
      colors={['#1e40af', '#3b82f6', '#60a5fa']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Skip Button */}
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>
            {isRTL ? 'تخطي' : 'Skip'}
          </Text>
        </TouchableOpacity>

        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name={current.icon as any} size={120} color="#fff" />
        </View>

        {/* Title */}
        <Text style={styles.title}>
          {isRTL ? current.titleAr : current.titleEn}
        </Text>

        {/* Description */}
        <Text style={styles.description}>
          {isRTL ? current.descAr : current.descEn}
        </Text>

        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentPage && styles.activeDot,
              ]}
            />
          ))}
        </View>

        {/* Next/Get Started Button */}
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {currentPage === onboardingData.length - 1
              ? isRTL
                ? 'ابدأ الآن'
                : 'Get Started'
              : isRTL
              ? 'التالي'
              : 'Next'}
          </Text>
        </TouchableOpacity>

        {/* App Name */}
        <Text style={styles.appName}>موقف | Mawqif</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 24,
    padding: 8,
  },
  skipText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  iconContainer: {
    marginBottom: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 18,
    color: '#e0e7ff',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 48,
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: 48,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    marginHorizontal: 6,
  },
  activeDot: {
    backgroundColor: '#fff',
    width: 24,
  },
  button: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#1e40af',
    fontSize: 18,
    fontWeight: 'bold',
  },
  appName: {
    position: 'absolute',
    bottom: 32,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
});
