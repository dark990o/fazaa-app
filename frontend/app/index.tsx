import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';

export default function Index() {
  const router = useRouter();
  const { isLoading, token } = useAuth();

  useEffect(() => {
    // Redirect based on authentication status
    if (!isLoading) {
      if (token) {
        // User is logged in, go to main app
        router.replace('/(tabs)/map');
      } else {
        // User is not logged in, go to login
        router.replace('/(auth)/login');
      }
    }
  }, [isLoading, token]);

  // Show loading screen while checking auth
  return (
    <LinearGradient
      colors={['#1e40af', '#3b82f6', '#60a5fa']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.appName}>موقف</Text>
        <Text style={styles.appNameEn}>Mawqif</Text>
        <ActivityIndicator size="large" color="#fff" style={styles.loader} />
        <Text style={styles.loadingText}>جاري التحميل...</Text>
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
  appName: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  appNameEn: {
    fontSize: 32,
    fontWeight: '600',
    color: '#e0e7ff',
    marginBottom: 48,
  },
  loader: {
    marginTop: 32,
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#e0e7ff',
  },
});

