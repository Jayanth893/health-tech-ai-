const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: any[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  isEmailVerified: boolean;
  is2FAEnabled?: boolean;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  bloodGroup?: string;
  height?: number;
  weight?: number;
  allergies?: string[];
  chronicConditions?: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relationship?: string;
  };
  preferences?: {
    language: string;
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
    darkMode: boolean;
  };
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

// Token management
const TOKEN_KEY = 'healthmate_token';
const REFRESH_KEY = 'healthmate_refresh';
const USER_KEY = 'healthmate_user';
const REMEMBER_KEY = 'healthmate_remember';

// Storage helper - uses localStorage if remember me, else sessionStorage
const storage = {
  getItem: (key: string): string | null => {
    const remember = localStorage.getItem(REMEMBER_KEY);
    if (remember === 'false') {
      return sessionStorage.getItem(key);
    }
    return localStorage.getItem(key);
  },
  setItem: (key: string, value: string, remember: boolean = true): void => {
    localStorage.setItem(REMEMBER_KEY, String(remember));
    if (remember) {
      localStorage.setItem(key, value);
    } else {
      sessionStorage.setItem(key, value);
    }
  },
  removeItem: (key: string): void => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  }
};

export const tokenManager = {
  getToken: (): string | null => storage.getItem(TOKEN_KEY),
  getRefreshToken: (): string | null => storage.getItem(REFRESH_KEY),
  setTokens: (tokens: AuthTokens, remember: boolean = true): void => {
    storage.setItem(TOKEN_KEY, tokens.accessToken, remember);
    storage.setItem(REFRESH_KEY, tokens.refreshToken, remember);
  },
  clearTokens: (): void => {
    storage.removeItem(TOKEN_KEY);
    storage.removeItem(REFRESH_KEY);
    storage.removeItem(USER_KEY);
    localStorage.removeItem(REMEMBER_KEY);
  },
  getUser: (): User | null => {
    const user = storage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },
  setUser: (user: User, remember: boolean = true): void => {
    storage.setItem(USER_KEY, JSON.stringify(user), remember);
  },
  shouldRemember: (): boolean => {
    return localStorage.getItem(REMEMBER_KEY) !== 'false';
  }
};

// API request helper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {})
  };

  // Add auth token if available
  const token = tokenManager.getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include'
    });

    const data = await response.json();

    // Handle token refresh on 401
    if (response.status === 401 && token) {
      const refreshed = await refreshAccessToken();
      if (refreshed) {
        // Retry request with new token
        headers['Authorization'] = `Bearer ${tokenManager.getToken()}`;
        const retryResponse = await fetch(url, {
          ...options,
          headers,
          credentials: 'include'
        });
        return await retryResponse.json();
      }
    }

    return data;
  } catch (error) {
    return {
      success: false,
      message: 'Network error. Please check your connection.'
    };
  }
}

// Refresh access token
async function refreshAccessToken(): Promise<boolean> {
  const refreshToken = tokenManager.getRefreshToken();
  if (!refreshToken) {
    tokenManager.clearTokens();
    return false;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken })
    });

    const data = await response.json();

    if (data.success && data.data) {
      tokenManager.setTokens(data.data);
      return true;
    }

    tokenManager.clearTokens();
    return false;
  } catch {
    tokenManager.clearTokens();
    return false;
  }
}

// Auth API
export const authAPI = {
  // Register
  register: async (data: SignupData): Promise<ApiResponse<{ user: User } & AuthTokens>> => {
    const response = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data)
    });

    if (response.success && response.data) {
      tokenManager.setTokens({
        accessToken: response.data.accessToken,
        refreshToken: response.data.refreshToken
      });
      tokenManager.setUser(response.data.user);
    }

    return response;
  },

  // Login
  login: async (credentials: LoginCredentials, rememberMe: boolean = true): Promise<ApiResponse<{ user: User; requiresOTP?: boolean } & AuthTokens>> => {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ ...credentials, rememberMe })
    });

    if (response.success && response.data) {
      tokenManager.setTokens({
        accessToken: response.data.accessToken,
        refreshToken: response.data.refreshToken
      }, rememberMe);
      tokenManager.setUser(response.data.user, rememberMe);
    }

    return response;
  },

  // Send OTP
  sendOTP: async (): Promise<ApiResponse<{ expiresIn: number }>> => {
    return apiRequest('/auth/otp/send', { method: 'POST' });
  },

  // Verify OTP
  verifyOTP: async (otp: string): Promise<ApiResponse<{ verified: boolean }>> => {
    return apiRequest('/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify({ otp })
    });
  },

  // Forgot Password
  forgotPassword: async (email: string): Promise<ApiResponse<null>> => {
    return apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  },

  // Reset Password
  resetPassword: async (token: string, password: string): Promise<ApiResponse<null>> => {
    return apiRequest('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password })
    });
  },

  // Logout
  logout: async (): Promise<ApiResponse<null>> => {
    const refreshToken = tokenManager.getRefreshToken();
    const response = await apiRequest('/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken })
    });
    tokenManager.clearTokens();
    return response;
  },

  // Logout from all devices
  logoutAll: async (): Promise<ApiResponse<null>> => {
    const response = await apiRequest('/auth/logout-all', { method: 'POST' });
    tokenManager.clearTokens();
    return response;
  },

  // Get current user
  getMe: async (): Promise<ApiResponse<{ user: User }>> => {
    return apiRequest('/auth/me');
  },

  // Google OAuth URL
  getGoogleAuthUrl: (): string => {
    return `${API_BASE_URL}/auth/google`;
  }
};

// User API
export const userAPI = {
  // Get profile
  getProfile: async (): Promise<ApiResponse<{ user: User }>> => {
    return apiRequest('/user/profile');
  },

  // Update profile
  updateProfile: async (data: Partial<User>): Promise<ApiResponse<{ user: User }>> => {
    return apiRequest('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  // Change password
  changePassword: async (currentPassword: string, newPassword: string): Promise<ApiResponse<null>> => {
    return apiRequest('/user/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword })
    });
  },

  // Update preferences
  updatePreferences: async (preferences: Partial<User['preferences']>): Promise<ApiResponse<{ preferences: User['preferences'] }>> => {
    return apiRequest('/user/preferences', {
      method: 'PUT',
      body: JSON.stringify(preferences)
    });
  },

  // Update emergency contact
  updateEmergencyContact: async (contact: User['emergencyContact']): Promise<ApiResponse<{ emergencyContact: User['emergencyContact'] }>> => {
    return apiRequest('/user/emergency-contact', {
      method: 'PUT',
      body: JSON.stringify(contact)
    });
  },

  // Update health info
  updateHealthInfo: async (data: { height?: number; weight?: number; allergies?: string[]; chronicConditions?: string[] }): Promise<ApiResponse<any>> => {
    return apiRequest('/user/health-info', {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  // Delete account
  deleteAccount: async (): Promise<ApiResponse<null>> => {
    return apiRequest('/user/account', { method: 'DELETE' });
  }
};

export default { authAPI, userAPI, tokenManager };
