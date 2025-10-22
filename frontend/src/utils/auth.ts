export interface User {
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

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

// Token storage utilities
export const tokenStorage = {
  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  },

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  },

  setTokens(tokens: AuthTokens): void {
    localStorage.setItem('accessToken', tokens.accessToken);
    localStorage.setItem('refreshToken', tokens.refreshToken);
  },

  clearTokens(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  hasValidToken(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;

    try {
      // Basic JWT validation - check if token is expired
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp > currentTime;
    } catch {
      return false;
    }
  }
};

// User data utilities
export const userStorage = {
  getUser(): User | null {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  },

  setUser(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
  },

  clearUser(): void {
    localStorage.removeItem('user');
  }
};

// Auth state utilities
export const authUtils = {
  isAuthenticated(): boolean {
    return tokenStorage.hasValidToken() && userStorage.getUser() !== null;
  },

  isAdmin(): boolean {
    const user = userStorage.getUser();
    return user?.role === 'admin';
  },

  hasRole(role: string): boolean {
    const user = userStorage.getUser();
    return user?.role === role;
  },

  logout(): void {
    tokenStorage.clearTokens();
    userStorage.clearUser();
  }
};
