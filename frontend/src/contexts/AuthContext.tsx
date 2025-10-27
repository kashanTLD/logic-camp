import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/auth/authService';
import type { LoginCredentials } from '../services/auth/authService';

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

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  hasRole: (role: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state on app load
  useEffect(() => {
    const initializeAuth = async () => {
      console.log('🔄 Initializing authentication...');
      const token = localStorage.getItem('accessToken');
      const userData = localStorage.getItem('user');
      
      console.log('📋 Auth tokens check:', { 
        hasToken: !!token, 
        hasUserData: !!userData,
        tokenLength: token?.length 
      });
      
      if (token && userData) {
        try {
          console.log('🔍 Verifying token with backend...');
          // Verify token with backend
          const response = await authService.getMe();
          
          if (response.success && response.data) {
            // Token is valid, set user from backend response
            console.log('✅ Token valid, user authenticated:', response.data.user.email);
            setUser(response.data.user);
          } else {
            throw new Error('Token validation failed');
          }
        } catch (error) {
          console.log('Token validation failed, attempting refresh:', error);
          
          // Try to refresh the token
          const refreshToken = localStorage.getItem('refreshToken');
          if (refreshToken) {
            try {
              console.log('🔄 Attempting token refresh...');
              const refreshResponse = await authService.refreshToken(refreshToken);
              if (refreshResponse.success && refreshResponse.data) {
                // Update access token and try again
                localStorage.setItem('accessToken', refreshResponse.data.accessToken);
                console.log('🔄 New access token obtained, retrying user verification...');
                
                // Retry getting user info with new token
                const retryResponse = await authService.getMe();
                if (retryResponse.success && retryResponse.data) {
                  setUser(retryResponse.data.user);
                  console.log('✅ Token refreshed successfully, user authenticated:', retryResponse.data.user.email);
                  return;
                }
              }
            } catch (refreshError) {
              console.log('❌ Token refresh failed:', refreshError);
            }
          } else {
            console.log('❌ No refresh token available');
          }
          
          // If refresh fails or no refresh token, clear storage
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('user');
          setUser(null);
        }
      } else {
        console.log('❌ No tokens found in localStorage');
      }
      
      console.log('🏁 Authentication initialization complete');
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      
      if (response.success && response.data) {
        const { user, tokens } = response.data;
        
        // Store tokens and user data
        localStorage.setItem('accessToken', tokens.accessToken);
        localStorage.setItem('refreshToken', tokens.refreshToken);
        localStorage.setItem('user', JSON.stringify(user));
        
        setUser(user);
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  const hasRole = (role: string): boolean => {
    return user?.role === role;
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    hasRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
