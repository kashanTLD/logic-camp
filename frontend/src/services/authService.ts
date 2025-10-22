import { apiClient } from './api';
import type { ApiResponse } from './api';
import type { LoginResponse, User } from '../utils/auth';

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
