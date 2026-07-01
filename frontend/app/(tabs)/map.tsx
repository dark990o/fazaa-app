import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Alert,
  I18nManager,
  SafeAreaView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useAuth } from '@/src/contexts/AuthContext';
import ApiService from '@/src/services/api';
import { LinearGradient } from 'expo-linear-gradient';

// Import MapView properly for native platforms
let MapView: any = null;
let Marker: any = null;
let PROVIDER_DEFAULT: any = null;

if (Platform.OS !== 'web') {
  try {
    const Maps = require('react-native-maps');
    MapView = Maps.default || Maps.MapView || Maps;
    Marker = Maps.Marker;
    PROVIDER_DEFAULT = Maps.PROVIDER_DEFAULT;
  } catch (error) {
    console.warn('react-native-maps not available:', error);
  }
}

export default function MapScreen() {
  const { user } = useAuth();
  const [location, setLocation] = useState<any>(null);
  const [parkingSpots, setParkingSpots] = useState<any[]>([]);
  const [showReportModal, setShowReportModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isLoadingMap, setIsLoadingMap] = useState(true);
  const isRTL = I18nManager.isRTL;

  useEffect(() => {
    requestLocationPermission();
    fetchParkingSpots();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const currentLocation = await Location.getCurrentPositionAsync({});
        setLocation({
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        });
      }
    } catch (error) {
      console.error('Location permission error:', error);
    }
  };

  const fetchParkingSpots = async () => {
    try {
      const response = await ApiService.getParkingSpots();
      setParkingSpots(response.data);
    } catch (error) {
      console.error('Error fetching parking spots:', error);
    }
  };

  const handleReport = async (reportType: string) => {
    if (!location) {
      Alert.alert(isRTL ? 'خطأ' : 'Error', isRTL ? 'لم يتم الحصول على الموقع' : 'Location not available');
      return;
    }

    setLoading(true);
    try {
      await ApiService.createReport({
        location: {
          latitude: location.latitude,
          longitude: location.longitude,
          address: 'موقعي الحالي',
          area_name: 'الدوحة',
        },
        report_type: reportType,
      });
      
      Alert.alert(
        isRTL ? 'نجاح' : 'Success',
        isRTL ? 'تم إرسال البلاغ بنجاح' : 'Report submitted successfully'
      );
      setShowReportModal(false);
      fetchParkingSpots();
    } catch (error) {
      Alert.alert(isRTL ? 'خطأ' : 'Error', isRTL ? 'فشل إرسال البلاغ' : 'Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'available':
        return '#10b981';
      case 'leaving_soon':
        return '#f59e0b';
      case 'occupied':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {isRTL ? 'مرحباً' : 'Welcome'}, {user?.full_name}
        </Text>
        <View style={styles.pointsBadge}>
          <Ionicons name="star" size={16} color="#f59e0b" />
          <Text style={styles.pointsText}>{user?.points || 0}</Text>
        </View>
      </View>

      {/* Map or List View */}
      {Platform.OS === 'web' || !MapView || !Marker ? (
        // Web or Native fallback: Show list of parking spots
        <ScrollView style={styles.map}>
          <View style={styles.webMapContainer}>
            <View style={styles.webMapPlaceholder}>
              <Ionicons name="map" size={64} color="#9ca3af" />
              <Text style={styles.webMapText}>
                {isRTL 
                  ? 'عرض الخريطة متاح على التطبيق المحمول' 
                  : 'Map view available on mobile app'}
              </Text>
            </View>
            
            <Text style={styles.spotsSectionTitle}>
              {isRTL ? 'المواقف القريبة' : 'Nearby Parking'}
            </Text>
            
            {parkingSpots.length > 0 ? parkingSpots.map((spot) => (
              <View key={spot.id} style={styles.spotCard}>
                <View
                  style={[
                    styles.spotIndicator,
                    { backgroundColor: getMarkerColor(spot.status) },
                  ]}
                />
                <View style={styles.spotInfo}>
                  <Text style={styles.spotTitle}>
                    {spot.location.landmark || spot.location.area_name}
                  </Text>
                  <Text style={styles.spotAddress}>{spot.location.address}</Text>
                  <Text
                    style={[
                      styles.spotStatus,
                      { color: getMarkerColor(spot.status) },
                    ]}
                  >
                    {spot.status === 'available'
                      ? isRTL
                        ? 'متاح'
                        : 'Available'
                      : spot.status === 'leaving_soon'
                      ? isRTL
                        ? 'سيغادر قريباً'
                        : 'Leaving Soon'
                      : isRTL
                      ? 'مشغول'
                      : 'Occupied'}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
              </View>
            )) : (
              <View style={styles.webMapPlaceholder}>
                <ActivityIndicator size="large" color="#3b82f6" />
                <Text style={styles.webMapText}>
                  {isRTL ? 'جاري تحميل المواقف...' : 'Loading parking spots...'}
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      ) : (
        // Native: Show MapView
        <MapView
          style={styles.map}
          provider={PROVIDER_DEFAULT}
          initialRegion={{
            latitude: 25.2854,
            longitude: 51.5310,
            latitudeDelta: 0.1,
            longitudeDelta: 0.1,
          }}
          region={location || undefined}
          showsUserLocation={true}
          showsMyLocationButton={true}
          onMapReady={() => setIsLoadingMap(false)}
        >
          {parkingSpots.length > 0 && parkingSpots.map((spot) => (
            <Marker
              key={spot.id}
              coordinate={{
                latitude: spot.location.latitude,
                longitude: spot.location.longitude,
              }}
              pinColor={getMarkerColor(spot.status)}
              title={spot.location.landmark || spot.location.area_name}
              description={isRTL ? `الحالة: ${spot.status}` : `Status: ${spot.status}`}
            />
          ))}
        </MapView>
      )}

      <TouchableOpacity
        style={styles.reportButton}
        onPress={() => setShowReportModal(true)}
      >
        <LinearGradient
          colors={['#2563eb', '#1e40af']}
          style={styles.reportButtonGradient}
        >
          <Ionicons name="add-circle" size={24} color="#fff" />
          <Text style={styles.reportButtonText}>
            {isRTL ? 'الإبلاغ عن موقف' : 'Report Parking'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Report Modal */}
      <Modal
        visible={showReportModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowReportModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {isRTL ? 'الإبلاغ عن موقف' : 'Report Parking'}
              </Text>
              <TouchableOpacity onPress={() => setShowReportModal(false)}>
                <Ionicons name="close" size={28} color="#6b7280" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.reportOption, { backgroundColor: '#10b98120' }]}
              onPress={() => handleReport('available_now')}
              disabled={loading}
            >
              <Ionicons name="checkmark-circle" size={32} color="#10b981" />
              <View style={styles.reportOptionText}>
                <Text style={styles.reportOptionTitle}>
                  {isRTL ? 'الموقف متاح الآن' : 'Available Now'}
                </Text>
                <Text style={styles.reportOptionDesc}>
                  {isRTL ? 'يوجد موقف فارغ هنا' : 'Empty parking spot here'}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.reportOption, { backgroundColor: '#f59e0b20' }]}
              onPress={() => handleReport('leaving_soon')}
              disabled={loading}
            >
              <Ionicons name="time" size={32} color="#f59e0b" />
              <View style={styles.reportOptionText}>
                <Text style={styles.reportOptionTitle}>
                  {isRTL ? 'سأغادر خلال 5 دقائق' : "I'll Leave in 5 Min"}
                </Text>
                <Text style={styles.reportOptionDesc}>
                  {isRTL ? 'سيتوفر موقف قريباً' : 'Parking will be free soon'}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.reportOption, { backgroundColor: '#ef444420' }]}
              onPress={() => handleReport('occupied')}
              disabled={loading}
            >
              <Ionicons name="close-circle" size={32} color="#ef4444" />
              <View style={styles.reportOptionText}>
                <Text style={styles.reportOptionTitle}>
                  {isRTL ? 'الموقف مشغول' : 'Parking Occupied'}
                </Text>
                <Text style={styles.reportOptionDesc}>
                  {isRTL ? 'لا يوجد مواقف فارغة' : 'No empty spots'}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pointsText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#92400e',
  },
  map: {
    flex: 1,
  },
  reportButton: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  reportButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  reportButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  reportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  reportOptionText: {
    marginLeft: 16,
    flex: 1,
  },
  reportOptionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  reportOptionDesc: {
    fontSize: 14,
    color: '#6b7280',
  },
  // Web-specific styles
  webMapContainer: {
    padding: 16,
  },
  webMapPlaceholder: {
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    padding: 48,
    alignItems: 'center',
    marginBottom: 24,
  },
  webMapText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  spotsSectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  spotCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  spotIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  spotInfo: {
    flex: 1,
  },
  spotTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  spotAddress: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  spotStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
});
