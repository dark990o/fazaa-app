import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  I18nManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/src/contexts/AuthContext';
import ApiService from '@/src/services/api';

export default function RewardsScreen() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'stats' | 'leaderboard'>('stats');
  const isRTL = I18nManager.isRTL;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, leaderboardRes] = await Promise.all([
        ApiService.getUserStats(),
        ApiService.getLeaderboard(),
      ]);
      setStats(statsRes.data);
      setLeaderboard(leaderboardRes.data);
    } catch (error) {
      console.error('Error fetching rewards data:', error);
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'bronze':
        return '#cd7f32';
      case 'silver':
        return '#c0c0c0';
      case 'gold':
        return '#ffd700';
      case 'platinum':
        return '#e5e4e2';
      case 'diamond':
        return '#b9f2ff';
      default:
        return '#6b7280';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'bronze':
        return 'medal';
      case 'silver':
        return 'medal';
      case 'gold':
        return 'trophy';
      case 'platinum':
        return 'trophy';
      case 'diamond':
        return 'diamond';
      default:
        return 'star';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {isRTL ? 'المكافآت' : 'Rewards'}
        </Text>
      </View>

      {/* Points Card */}
      <LinearGradient
        colors={['#8b5cf6', '#6366f1']}
        style={styles.pointsCard}
      >
        <View style={styles.pointsContent}>
          <View style={styles.pointsLeft}>
            <Text style={styles.pointsLabel}>
              {isRTL ? 'إجمالي النقاط' : 'Total Points'}
            </Text>
            <Text style={styles.pointsValue}>{stats?.points || 0}</Text>
          </View>
          <View style={styles.levelBadge}>
            <Ionicons
              name={getLevelIcon(user?.level || 'bronze') as any}
              size={32}
              color={getLevelColor(user?.level || 'bronze')}
            />
            <Text style={styles.levelText}>
              {user?.level?.toUpperCase() || 'BRONZE'}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="flag" size={32} color="#3b82f6" />
          <Text style={styles.statValue}>{stats?.total_reports || 0}</Text>
          <Text style={styles.statLabel}>
            {isRTL ? 'إجمالي البلاغات' : 'Total Reports'}
          </Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle" size={32} color="#10b981" />
          <Text style={styles.statValue}>{stats?.verified_reports || 0}</Text>
          <Text style={styles.statLabel}>
            {isRTL ? 'بلاغات موثقة' : 'Verified Reports'}
          </Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="shield-checkmark" size={32} color="#f59e0b" />
          <Text style={styles.statValue}>
            {Math.round(stats?.trust_score || 100)}
          </Text>
          <Text style={styles.statLabel}>
            {isRTL ? 'درجة الثقة' : 'Trust Score'}
          </Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'stats' && styles.activeTab,
          ]}
          onPress={() => setActiveTab('stats')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'stats' && styles.activeTabText,
            ]}
          >
            {isRTL ? 'المستويات' : 'Levels'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'leaderboard' && styles.activeTab,
          ]}
          onPress={() => setActiveTab('leaderboard')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'leaderboard' && styles.activeTabText,
            ]}
          >
            {isRTL ? 'لوحة المتصدرين' : 'Leaderboard'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {activeTab === 'stats' ? (
          <View style={styles.levelsContent}>
            {['bronze', 'silver', 'gold', 'platinum', 'diamond'].map((level, index) => (
              <View key={level} style={styles.levelCard}>
                <View
                  style={[
                    styles.levelIconContainer,
                    { backgroundColor: `${getLevelColor(level)}20` },
                  ]}
                >
                  <Ionicons
                    name={getLevelIcon(level) as any}
                    size={32}
                    color={getLevelColor(level)}
                  />
                </View>
                <View style={styles.levelInfo}>
                  <Text style={styles.levelName}>{level.toUpperCase()}</Text>
                  <Text style={styles.levelPoints}>
                    {index === 0 && '0-99'}
                    {index === 1 && '100-499'}
                    {index === 2 && '500-1499'}
                    {index === 3 && '1500-4999'}
                    {index === 4 && '5000+'}
                    {isRTL ? ' نقطة' : ' points'}
                  </Text>
                </View>
                {user?.level === level && (
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentText}>
                      {isRTL ? 'مستواك' : 'Current'}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.leaderboardContent}>
            {leaderboard.map((item, index) => (
              <View key={index} style={styles.leaderboardCard}>
                <View style={styles.rankContainer}>
                  <Text style={styles.rankNumber}>#{item.rank}</Text>
                </View>
                <View style={styles.leaderboardInfo}>
                  <Text style={styles.leaderboardName}>{item.full_name}</Text>
                  <Text style={styles.leaderboardPoints}>
                    {item.points} {isRTL ? 'نقطة' : 'points'}
                  </Text>
                </View>
                <Ionicons
                  name={getLevelIcon(item.level) as any}
                  size={24}
                  color={getLevelColor(item.level)}
                />
              </View>
            ))}
          </View>
        )}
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
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  pointsCard: {
    margin: 16,
    borderRadius: 20,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  pointsContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pointsLeft: {},
  pointsLabel: {
    fontSize: 16,
    color: '#e0e7ff',
    marginBottom: 8,
  },
  pointsValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  levelBadge: {
    alignItems: 'center',
  },
  levelText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 4,
  },
  tabs: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#3b82f6',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
  activeTabText: {
    color: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  levelsContent: {
    paddingBottom: 24,
  },
  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  levelIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  levelInfo: {
    flex: 1,
  },
  levelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  levelPoints: {
    fontSize: 14,
    color: '#6b7280',
  },
  currentBadge: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  currentText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  leaderboardContent: {
    paddingBottom: 24,
  },
  leaderboardCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  rankContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6b7280',
  },
  leaderboardInfo: {
    flex: 1,
  },
  leaderboardName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  leaderboardPoints: {
    fontSize: 14,
    color: '#6b7280',
  },
});
