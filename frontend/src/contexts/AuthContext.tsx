import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../shared/api';

interface User {
  _id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Prevents SSR/localStorage access errors
    if (typeof window === 'undefined') return;

    try {
      const token = localStorage.getItem('accessToken');
      const userData = localStorage.getItem('user');

      if (token && userData) {
        try {
          const parsedUser = JSON.parse(userData);
          if (parsedUser && typeof parsedUser === 'object') {
            setUser(parsedUser);
          } else {
            throw new Error('Invalid user format');
          }
        } catch (err) {
          console.warn('Invalid user data in localStorage, clearing it.', err);
          localStorage.removeItem('user');
        }
      }
    } catch (err) {
      console.error('Error reading localStorage:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    console.log('Attempting login for:', email);

    try {
      const payload: any = await api.login(email, password);
      console.log('Raw login response:', payload);

      if (!payload || !payload.user || !payload.accessToken) {
        console.error('Invalid response structure:', payload);
        throw new Error('Invalid response from server');
      }

      localStorage.setItem('user', JSON.stringify(payload.user));
      setUser(payload.user);
      console.log('User successfully logged in:', payload.user);

    } catch (error: any) {
      console.error('Login error:', error);
      throw new Error(error.message || 'An error occurred during login');
    }
  };

  const logout = () => {
    try {
      api.clearTokens();
      localStorage.removeItem('user');
      setUser(null);
      console.log('User logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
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
