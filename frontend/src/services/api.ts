import axios, { AxiosInstance } from 'axios';
import { storage } from '@/src/utils/storage';

const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: `${API_URL}/api`,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await storage.getItem('auth_token', null);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized
          storage.removeItem('auth_token');
          storage.removeItem('user_data');
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.api.post('/auth/login', { email, password });
  }

  async register(data: any) {
    return this.api.post('/auth/register', data);
  }

  async getMe() {
    return this.api.get('/auth/me');
  }

  // User endpoints
  async updateProfile(data: any) {
    return this.api.put('/user/profile', data);
  }

  async getUserStats() {
    return this.api.get('/user/stats');
  }

  async getLeaderboard() {
    return this.api.get('/user/leaderboard');
  }

  // Parking endpoints
  async getParkingSpots(latitude?: number, longitude?: number) {
    return this.api.get('/parking/spots', {
      params: { latitude, longitude }
    });
  }

  async createReport(data: any) {
    return this.api.post('/parking/report', data);
  }

  async verifyReport(reportId: string, isCorrect: boolean) {
    return this.api.post('/parking/verify', {
      report_id: reportId,
      is_correct: isCorrect
    });
  }

  // AI endpoints
  async predictAvailability(location: any) {
    return this.api.post('/ai/predict', { location });
  }

  // Notifications endpoints
  async getNotifications(limit: number = 50) {
    return this.api.get('/notifications', { params: { limit } });
  }

  async markNotificationRead(notificationId: string) {
    return this.api.put(`/notifications/${notificationId}/read`);
  }

  // Achievements endpoints
  async getAchievements() {
    return this.api.get('/achievements');
  }

  async getUserAchievements() {
    return this.api.get('/user/achievements');
  }

  // Subscription endpoints
  async getSubscriptionPlans() {
    return this.api.get('/subscriptions/plans');
  }

  async createSubscription(plan: string, paymentMethodId?: string) {
    return this.api.post('/subscriptions/subscribe', {
      plan,
      payment_method_id: paymentMethodId
    });
  }

  // Admin endpoints
  async getAdminStats() {
    return this.api.get('/admin/stats');
  }

  async getAllUsers(skip: number = 0, limit: number = 50) {
    return this.api.get('/admin/users', { params: { skip, limit } });
  }

  async banUser(userId: string) {
    return this.api.put(`/admin/users/${userId}/ban`);
  }
}

export default new ApiService();
