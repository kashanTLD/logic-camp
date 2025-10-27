import { apiClient } from '../api';
import type { ApiResponse } from '../api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'sales' | 'support' | 'tech' | 'manager';
  phone_number?: string;
  department?: string;
  designation?: string;
}

interface User {
  _id: string;
  email: string;
  name: string;
  role: 'admin' | 'sales' | 'support' | 'tech' | 'manager';
  phone_number?: string;
  department?: string;
  designation?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> {
    return apiClient.post<LoginResponse>('/admin/auth/login', credentials);
  }

  async register(userData: RegisterData): Promise<ApiResponse<User>> {
    return apiClient.post<User>('/admin/auth/register', userData);
  }

  async getMe(): Promise<ApiResponse<{ user: User }>> {
    return apiClient.get<{ user: User }>('/auth/me');
  }

  async refreshToken(refreshToken: string): Promise<ApiResponse<{ accessToken: string }>> {
    return apiClient.post<{ accessToken: string }>('/auth/refresh', { refreshToken });
  }
}

export const authService = new AuthService();
