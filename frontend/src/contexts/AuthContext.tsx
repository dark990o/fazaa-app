import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { storage } from '@/src/utils/storage';
import axios from 'axios';

interface User {
  id: string;
  email: string;
  full_name: string;
  points: number;
  level: string;
  role: string;
  language: string;
  theme: string;
  referral_code?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const storedToken = await storage.getItem('auth_token', null);
      const storedUser = await storage.getItem('user_data', null);
      
      if (storedToken && storedUser) {
        setToken(storedToken as string);
        setUser(JSON.parse(storedUser as string));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL;
      const response = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password
      });

      const { access_token, user: userData } = response.data;
      
      await storage.setItem('auth_token', access_token);
      await storage.setItem('user_data', JSON.stringify(userData));
      
      setToken(access_token);
      setUser(userData);
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'فشل تسجيل الدخول');
    }
  };

  const register = async (data: any) => {
    try {
      const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL;
      const response = await axios.post(`${API_URL}/api/auth/register`, data);

      const { access_token, user: userData } = response.data;
      
      await storage.setItem('auth_token', access_token);
      await storage.setItem('user_data', JSON.stringify(userData));
      
      setToken(access_token);
      setUser(userData);
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'فشل إنشاء الحساب');
    }
  };

  const logout = async () => {
    await storage.removeItem('auth_token');
    await storage.removeItem('user_data');
    setToken(null);
    setUser(null);
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      storage.setItem('user_data', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        register,
        logout,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
