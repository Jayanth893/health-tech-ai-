import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI, userAPI, tokenManager, User } from '../services/api.service';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  requiresOTP: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  verifyOTP: (otp: string) => Promise<{ success: boolean; message: string }>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  logoutAll: () => Promise<void>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  resetPassword: (token: string, password: string) => Promise<{ success: boolean; message: string }>;
  updateUser: (data: Partial<User>) => Promise<{ success: boolean; message: string }>;
  refreshUser: () => Promise<void>;
  googleLogin: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [requiresOTP, setRequiresOTP] = useState(false);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      const storedUser = tokenManager.getUser();
      const token = tokenManager.getToken();

      if (storedUser && token) {
        setUser(storedUser);
        
        // Try to validate token by fetching current user
        // But don't clear tokens on network errors - only on actual auth failures
        try {
          const response = await authAPI.getMe();
          if (response.success && response.data) {
            setUser(response.data.user);
            tokenManager.setUser(response.data.user, tokenManager.shouldRemember());
          }
          // If response is not success, we keep the stored user - don't clear tokens
          // This prevents logout on temporary backend issues
        } catch (error: any) {
          // Only clear tokens if we get a 401 (unauthorized) response
          // Don't clear on network errors or server errors
          if (error?.status === 401 || error?.response?.status === 401) {
            tokenManager.clearTokens();
            setUser(null);
          }
          // Otherwise, keep the user logged in with stored data
          console.log('Token validation skipped due to backend error, keeping session');
        }
      }

      setIsLoading(false);
    };

    initAuth();
  }, []);

  // Login
  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    try {
      // Always save login permanently (rememberMe = true)
      const response = await authAPI.login({ email, password }, true);

      if (response.success && response.data) {
        const { user, requiresOTP: needsOTP } = response.data;
        
        if (needsOTP) {
          setRequiresOTP(true);
          setUser(user);
          setIsLoading(false);
          return { success: true, message: 'Please enter the OTP sent to your email' };
        }

        setUser(user);
        setRequiresOTP(false);
        setIsLoading(false);
        return { success: true, message: 'Login successful' };
      }

      setIsLoading(false);
      return { success: false, message: response.message || 'Login failed' };
    } catch (error) {
      setIsLoading(false);
      return { success: false, message: 'An error occurred during login' };
    }
  }, []);

  // Verify OTP
  const verifyOTP = useCallback(async (otp: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    try {
      const response = await authAPI.verifyOTP(otp);

      if (response.success) {
        // Refresh user data after OTP verification
        const userResponse = await authAPI.getMe();
        if (userResponse.success && userResponse.data) {
          setUser(userResponse.data.user);
          tokenManager.setUser(userResponse.data.user);
        }
        
        setRequiresOTP(false);
        setIsLoading(false);
        return { success: true, message: 'Verification successful' };
      }

      setIsLoading(false);
      return { success: false, message: response.message || 'Invalid OTP' };
    } catch (error) {
      setIsLoading(false);
      return { success: false, message: 'An error occurred during verification' };
    }
  }, []);

  // Register
  const register = useCallback(async (
    name: string, 
    email: string, 
    password: string, 
    phone?: string
  ): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    try {
      const response = await authAPI.register({ name, email, password, phone });

      if (response.success && response.data) {
        setUser(response.data.user);
        setIsLoading(false);
        return { success: true, message: 'Account created successfully' };
      }

      setIsLoading(false);
      return { success: false, message: response.message || 'Registration failed' };
    } catch (error) {
      setIsLoading(false);
      return { success: false, message: 'An error occurred during registration' };
    }
  }, []);

  // Logout
  const logout = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    
    try {
      await authAPI.logout();
    } finally {
      setUser(null);
      setRequiresOTP(false);
      setIsLoading(false);
    }
  }, []);

  // Logout from all devices
  const logoutAll = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    
    try {
      await authAPI.logoutAll();
    } finally {
      setUser(null);
      setRequiresOTP(false);
      setIsLoading(false);
    }
  }, []);

  // Forgot password
  const forgotPassword = useCallback(async (email: string): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await authAPI.forgotPassword(email);
      return { 
        success: response.success, 
        message: response.message || 'If an account exists, a reset link has been sent' 
      };
    } catch {
      return { success: false, message: 'An error occurred' };
    }
  }, []);

  // Reset password
  const resetPassword = useCallback(async (token: string, password: string): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await authAPI.resetPassword(token, password);
      return { 
        success: response.success, 
        message: response.message || 'Password reset successful' 
      };
    } catch {
      return { success: false, message: 'An error occurred' };
    }
  }, []);

  // Update user profile
  const updateUser = useCallback(async (data: Partial<User>): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await userAPI.updateProfile(data);
      
      if (response.success && response.data) {
        setUser(response.data.user);
        tokenManager.setUser(response.data.user);
        return { success: true, message: 'Profile updated successfully' };
      }

      return { success: false, message: response.message || 'Update failed' };
    } catch {
      return { success: false, message: 'An error occurred' };
    }
  }, []);

  // Refresh user data
  const refreshUser = useCallback(async (): Promise<void> => {
    try {
      const response = await authAPI.getMe();
      if (response.success && response.data) {
        setUser(response.data.user);
        tokenManager.setUser(response.data.user);
      }
    } catch (error) {
      console.error('Failed to refresh user:', error);
    }
  }, []);

  // Google OAuth login
  const googleLogin = useCallback((): void => {
    window.location.href = authAPI.getGoogleAuthUrl();
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user && !requiresOTP,
    isLoading,
    requiresOTP,
    login,
    verifyOTP,
    register,
    logout,
    logoutAll,
    forgotPassword,
    resetPassword,
    updateUser,
    refreshUser,
    googleLogin
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
