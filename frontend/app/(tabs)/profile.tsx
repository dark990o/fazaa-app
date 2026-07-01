import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  SafeAreaView,
  I18nManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/src/contexts/AuthContext';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { user, logout, updateUser } = useAuth();
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(user?.theme === 'dark');
  const [isRTL, setIsRTL] = useState(I18nManager.isRTL);

  const handleLogout = () => {
    Alert.alert(
      isRTL ? 'تسجيل الخروج' : 'Logout',
      isRTL ? 'هل أنت متأكد من تسجيل الخروج؟' : 'Are you sure you want to logout?',
      [
        {
          text: isRTL ? 'إلغاء' : 'Cancel',
          style: 'cancel',
        },
        {
          text: isRTL ? 'تسجيل الخروج' : 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const handleThemeToggle = (value: boolean) => {
    setIsDarkMode(value);
    updateUser({ theme: value ? 'dark' : 'light' });
  };

  const ProfileOption = ({
    icon,
    title,
    subtitle,
    onPress,
    showChevron = true,
    rightComponent,
  }: any) => (
    <TouchableOpacity style={styles.option} onPress={onPress} disabled={!!rightComponent}>
      <View style={styles.optionLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={24} color="#3b82f6" />
        </View>
        <View>
          <Text style={styles.optionTitle}>{title}</Text>
          {subtitle && <Text style={styles.optionSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent || (
        showChevron && <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <LinearGradient colors={['#3b82f6', '#2563eb']} style={styles.header}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.full_name?.charAt(0)?.toUpperCase() || 'M'}
              </Text>
            </View>
          </View>
          <Text style={styles.userName}>{user?.full_name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user?.points || 0}</Text>
              <Text style={styles.statLabel}>{isRTL ? 'النقاط' : 'Points'}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user?.level?.toUpperCase() || 'BRONZE'}</Text>
              <Text style={styles.statLabel}>{isRTL ? 'المستوى' : 'Level'}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Referral Code */}
        <View style={styles.section}>
          <View style={styles.referralCard}>
            <Ionicons name="gift" size={32} color="#8b5cf6" />
            <View style={styles.referralInfo}>
              <Text style={styles.referralTitle}>
                {isRTL ? 'رمز الإحالة الخاص بك' : 'Your Referral Code'}
              </Text>
              <Text style={styles.referralCode}>{user?.referral_code || 'N/A'}</Text>
            </View>
            <TouchableOpacity style={styles.copyButton}>
              <Ionicons name="copy-outline" size={20} color="#8b5cf6" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {isRTL ? 'إعدادات الحساب' : 'Account Settings'}
          </Text>
          
          <ProfileOption
            icon="person-outline"
            title={isRTL ? 'تعديل الملف الشخصي' : 'Edit Profile'}
            subtitle={isRTL ? 'الاسم، الهاتف، الصورة' : 'Name, Phone, Picture'}
            onPress={() => {
              Alert.alert(
                isRTL ? 'قريباً' : 'Coming Soon',
                isRTL ? 'ستتوفر هذه الميزة قريباً' : 'This feature will be available soon'
              );
            }}
          />
          
          <ProfileOption
            icon="map-outline"
            title={isRTL ? 'الخريطة الرئيسية' : 'Main Map'}
            subtitle={isRTL ? 'العودة إلى الخريطة' : 'Back to map'}
            onPress={() => router.push('/(tabs)/map')}
          />
          
          <ProfileOption
            icon="notifications-outline"
            title={isRTL ? 'الإشعارات' : 'Notifications'}
            subtitle={isRTL ? 'إدارة التنبيهات' : 'Manage alerts'}
            onPress={() => router.push('/(tabs)/notifications')}
          />
          
          <ProfileOption
            icon="trophy-outline"
            title={isRTL ? 'المكافآت والنقاط' : 'Rewards & Points'}
            subtitle={isRTL ? 'لوحة المتصدرين' : 'Leaderboard'}
            onPress={() => router.push('/(tabs)/rewards')}
          />
          
          <ProfileOption
            icon="language-outline"
            title={isRTL ? 'اللغة' : 'Language'}
            subtitle={isRTL ? 'العربية' : 'English'}
            onPress={() => {
              Alert.alert(
                isRTL ? 'اللغة' : 'Language',
                isRTL ? 'تغيير اللغة سيكون متاحاً قريباً' : 'Language switching will be available soon'
              );
            }}
          />
          
          <ProfileOption
            icon="moon-outline"
            title={isRTL ? 'الوضع الداكن' : 'Dark Mode'}
            rightComponent={
              <Switch
                value={isDarkMode}
                onValueChange={handleThemeToggle}
                trackColor={{ false: '#d1d5db', true: '#3b82f6' }}
                thumbColor={isDarkMode ? '#fff' : '#f3f4f6'}
              />
            }
          />
        </View>

        {/* Premium */}
        <View style={styles.section}>
          <LinearGradient
            colors={['#fbbf24', '#f59e0b']}
            style={styles.premiumCard}
          >
            <Ionicons name="star" size={32} color="#fff" />
            <View style={styles.premiumInfo}>
              <Text style={styles.premiumTitle}>
                {isRTL ? 'انتقل إلى بريميوم' : 'Upgrade to Premium'}
              </Text>
              <Text style={styles.premiumDesc}>
                {isRTL ? 'احصل على ميزات إضافية وتوقعات AI' : 'Get extra features and AI predictions'}
              </Text>
            </View>
            <TouchableOpacity style={styles.premiumButton}>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Other Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {isRTL ? 'أخرى' : 'Other'}
          </Text>
          
          <ProfileOption
            icon="help-circle-outline"
            title={isRTL ? 'المساعدة والدعم' : 'Help & Support'}
            onPress={() => {
              Alert.alert(
                isRTL ? 'المساعدة' : 'Help',
                isRTL ? 'للمساعدة يرجى التواصل معنا على support@mawqif.qa' : 'For help, please contact us at support@mawqif.qa'
              );
            }}
          />
          
          <ProfileOption
            icon="document-text-outline"
            title={isRTL ? 'الشروط والأحكام' : 'Terms & Conditions'}
            onPress={() => {
              Alert.alert(
                isRTL ? 'الشروط والأحكام' : 'Terms & Conditions',
                isRTL ? 'سيتم عرض الشروط والأحكام قريباً' : 'Terms and conditions will be available soon'
              );
            }}
          />
          
          <ProfileOption
            icon="shield-checkmark-outline"
            title={isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
            onPress={() => {
              Alert.alert(
                isRTL ? 'سياسة الخصوصية' : 'Privacy Policy',
                isRTL ? 'سيتم عرض سياسة الخصوصية قريباً' : 'Privacy policy will be available soon'
              );
            }}
          />
          
          <ProfileOption
            icon="information-circle-outline"
            title={isRTL ? 'حول التطبيق' : 'About App'}
            subtitle="Version 1.0.0"
            onPress={() => {
              Alert.alert(
                isRTL ? 'حول موقف' : 'About Mawqif',
                isRTL 
                  ? 'موقف - تطبيق ذكي للعثور على مواقف السيارات في قطر\nالإصدار: 1.0.0'
                  : 'Mawqif - Smart parking finder app for Qatar\nVersion: 1.0.0'
              );
            }}
          />
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#ef4444" />
            <Text style={styles.logoutText}>
              {isRTL ? 'تسجيل الخروج' : 'Logout'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 24,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#e0e7ff',
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: '#e0e7ff',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#ffffff40',
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  referralCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  referralInfo: {
    flex: 1,
    marginLeft: 16,
  },
  referralTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  referralCode: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8b5cf6',
  },
  copyButton: {
    padding: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  optionSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 2,
  },
  premiumCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  premiumInfo: {
    flex: 1,
    marginLeft: 16,
  },
  premiumTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  premiumDesc: {
    fontSize: 14,
    color: '#fef3c7',
  },
  premiumButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ef4444',
    marginLeft: 8,
  },
});
