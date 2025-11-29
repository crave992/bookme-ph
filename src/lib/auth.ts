import { createSupabaseClient } from './supabase';
import { createSupabaseServerClient } from './supabase-server';
import { AuthUser, LoginCredentials, SignupCredentials, AuthResponse } from './types';
import { loginSchema, signupSchema } from './schemas';
import { z } from 'zod';

// JWT token utilities
export const generateRefreshToken = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

export const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
};

// Authentication service
export class AuthService {
  private static instance: AuthService;
  
  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  // Login with email and password
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      // Validate input
      const validatedCredentials = loginSchema.parse(credentials);
      
      const supabase = createSupabaseClient();
      
      // Sign in with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email: validatedCredentials.email,
        password: validatedCredentials.password,
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (!data.user) {
        return { user: null, error: 'Login failed' };
      }

      // Get user profile from our users table
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single();

      if (profileError || !userProfile) {
        return { user: null, error: 'User profile not found' };
      }

      // Update last login
      await supabase
        .from('users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', data.user.id);

      // Generate refresh token
      const refreshToken = generateRefreshToken();
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + (validatedCredentials.rememberMe ? 30 : 7));

      // Store refresh token
      await supabase
        .from('user_sessions')
        .insert({
          user_id: data.user.id,
          refresh_token: refreshToken,
          expires_at: expiresAt.toISOString(),
        });

      const authUser: AuthUser = {
        id: userProfile.id,
        email: userProfile.email,
        firstName: userProfile.first_name,
        lastName: userProfile.last_name,
        phone: userProfile.phone,
        avatar: userProfile.avatar,
        role: userProfile.role,
        isActive: userProfile.is_active,
        emailVerified: userProfile.email_verified,
        lastLogin: userProfile.last_login,
        createdAt: userProfile.created_at,
        updatedAt: userProfile.updated_at,
        accessToken: data.session?.access_token,
        refreshToken,
      };

      return { user: authUser, error: null };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return { user: null, error: error.issues[0].message };
      }
      return { user: null, error: 'Login failed' };
    }
  }

  // Sign up new user
  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    try {
      // Validate input
      const validatedCredentials = signupSchema.parse(credentials);
      
      const supabase = createSupabaseClient();
      
      // Sign up with Supabase
      const { data, error } = await supabase.auth.signUp({
        email: validatedCredentials.email,
        password: validatedCredentials.password,
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (!data.user) {
        return { user: null, error: 'Signup failed' };
      }

      // Create user profile using RPC function (bypasses RLS)
      const { error: profileError } = await supabase.rpc('insert_user_profile', {
        p_id: data.user.id,
        p_email: validatedCredentials.email,
        p_first_name: validatedCredentials.firstName,
        p_last_name: validatedCredentials.lastName,
        p_phone: validatedCredentials.phone || null,
        p_avatar: null,
        p_role: validatedCredentials.role || 'user',
        p_is_active: true,
        p_email_verified: false,
      });

      if (profileError) {
        return { user: null, error: 'Failed to create user profile' };
      }

      return { 
        user: null, 
        error: null, 
        message: 'Please check your email to verify your account' 
      };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return { user: null, error: error.issues[0].message };
      }
      return { user: null, error: 'Signup failed' };
    }
  }

  // Social login (Google/Facebook)
  async socialLogin(provider: 'google' | 'facebook'): Promise<AuthResponse> {
    try {
      const supabase = createSupabaseClient();
      
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        return { user: null, error: error.message };
      }

      return { user: null, error: null, message: 'Redirecting to login...' };
    } catch (error) {
      return { user: null, error: 'Social login failed' };
    }
  }

  // Refresh access token
  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    try {
      const supabase = createSupabaseClient();
      
      // Check if refresh token exists and is valid
      const { data: session, error } = await supabase
        .from('user_sessions')
        .select('*')
        .eq('refresh_token', refreshToken)
        .gt('expires_at', new Date().toISOString())
        .single();

      if (error || !session) {
        return { user: null, error: 'Invalid refresh token' };
      }

      // Get user data
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', session.user_id)
        .single();

      if (profileError || !userProfile) {
        return { user: null, error: 'User not found' };
      }

      // Generate new refresh token
      const newRefreshToken = generateRefreshToken();
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7);

      // Update refresh token
      await supabase
        .from('user_sessions')
        .update({
          refresh_token: newRefreshToken,
          expires_at: expiresAt.toISOString(),
        })
        .eq('id', session.id);

      const authUser: AuthUser = {
        id: userProfile.id,
        email: userProfile.email,
        firstName: userProfile.first_name,
        lastName: userProfile.last_name,
        phone: userProfile.phone,
        avatar: userProfile.avatar,
        role: userProfile.role,
        isActive: userProfile.is_active,
        emailVerified: userProfile.email_verified,
        lastLogin: userProfile.last_login,
        createdAt: userProfile.created_at,
        updatedAt: userProfile.updated_at,
        refreshToken: newRefreshToken,
      };

      return { user: authUser, error: null };
    } catch (error) {
      return { user: null, error: 'Token refresh failed' };
    }
  }

  // Logout
  async logout(): Promise<{ error: string | null }> {
    try {
      const supabase = createSupabaseClient();
      
      // Sign out from Supabase
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        return { error: error.message };
      }

      return { error: null };
    } catch (error) {
      return { error: 'Logout failed' };
    }
  }

  // Get current user (server-side)
  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const supabase = await createSupabaseServerClient();
      
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error || !user) {
        return null;
      }

      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError || !userProfile) {
        return null;
      }

      return {
        id: userProfile.id,
        email: userProfile.email,
        firstName: userProfile.first_name,
        lastName: userProfile.last_name,
        phone: userProfile.phone,
        avatar: userProfile.avatar,
        role: userProfile.role,
        isActive: userProfile.is_active,
        emailVerified: userProfile.email_verified,
        lastLogin: userProfile.last_login,
        createdAt: userProfile.created_at,
        updatedAt: userProfile.updated_at,
      };
    } catch (error) {
      return null;
    }
  }
}

// Export singleton instance
export const authService = AuthService.getInstance();
