import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { queryKeys } from '@/lib/query-keys';
import type { User, LoginCredentials, SignupCredentials, AuthResponse } from '@/lib/types';

// Transform Supabase user to our User type
function transformUser(user: any): User | null {
  if (!user) return null;

  return {
    id: user.id,
    email: user.email || '',
    firstName: user.user_metadata?.first_name || user.user_metadata?.firstName || '',
    lastName: user.user_metadata?.last_name || user.user_metadata?.lastName || '',
    phone: user.user_metadata?.phone || undefined,
    avatar: user.user_metadata?.avatar || user.user_metadata?.avatar_url || undefined,
    role: (user.user_metadata?.role as User['role']) || 'user',
    isActive: true,
    emailVerified: user.email_confirmed_at !== null,
    lastLogin: user.last_sign_in_at || undefined,
    createdAt: user.created_at || new Date().toISOString(),
    updatedAt: user.updated_at || new Date().toISOString(),
  };
}

// Get current authenticated user
export const useAuth = () => {
  return useQuery({
    queryKey: queryKeys.auth.user,
    queryFn: async (): Promise<User | null> => {
      // Get auth user
      const {
        data: { user: authUser },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !authUser) {
        return null;
      }

      // Get user profile from users table
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (profileError || !userProfile) {
        return null;
      }

      // Transform to our User type
      return {
        id: userProfile.id,
        email: userProfile.email,
        firstName: userProfile.first_name,
        lastName: userProfile.last_name,
        phone: userProfile.phone || undefined,
        avatar: userProfile.avatar || undefined,
        role: userProfile.role,
        isActive: userProfile.is_active,
        emailVerified: userProfile.email_verified,
        lastLogin: userProfile.last_login || undefined,
        createdAt: userProfile.created_at,
        updatedAt: userProfile.updated_at,
      };
    },
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: true,
  });
};

// Get current session
export const useSession = () => {
  return useQuery({
    queryKey: queryKeys.auth.session,
    queryFn: async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        throw error;
      }

      return session;
    },
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: true,
  });
};

// Sign in mutation
export const useSignIn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<AuthResponse> => {
      // Sign in with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      });

      if (authError) {
        return {
          user: null,
          error: authError.message,
        };
      }

      if (!authData.user) {
        return {
          user: null,
          error: 'Login failed',
        };
      }

      // Get user profile from users table
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (profileError || !userProfile) {
        return {
          user: null,
          error: 'User profile not found',
        };
      }

      // Update last login
      await supabase
        .from('users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', authData.user.id);

      // Transform to our User type
      const user: User = {
        id: userProfile.id,
        email: userProfile.email,
        firstName: userProfile.first_name,
        lastName: userProfile.last_name,
        phone: userProfile.phone || undefined,
        avatar: userProfile.avatar || undefined,
        role: userProfile.role,
        isActive: userProfile.is_active,
        emailVerified: userProfile.email_verified,
        lastLogin: userProfile.last_login || undefined,
        createdAt: userProfile.created_at,
        updatedAt: userProfile.updated_at,
      };
      
      // Ensure session is properly set in cookies
      // The createBrowserClient from @supabase/ssr handles this automatically,
      // but we need to make sure the session is available
      if (authData.session) {
        // Session is automatically stored in cookies by createBrowserClient
        // No additional action needed
      }

      // Invalidate auth queries
      await queryClient.invalidateQueries({
        queryKey: queryKeys.auth.all,
      });

      return {
        user: { ...user, accessToken: authData.session?.access_token },
        error: null,
      };
    },
  });
};

// Sign up mutation
export const useSignUp = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: SignupCredentials): Promise<AuthResponse> => {
      // Sign up with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,
        options: {
          data: {
            first_name: credentials.firstName,
            last_name: credentials.lastName,
            phone: credentials.phone,
            role: credentials.role || 'user',
          },
        },
      });

      if (authError) {
        return {
          user: null,
          error: authError.message,
        };
      }

      if (!authData.user) {
        return {
          user: null,
          error: 'Signup failed',
        };
      }

      // Create user profile using RPC function (bypasses RLS)
      const { error: profileError } = await supabase.rpc('insert_user_profile', {
        p_id: authData.user.id,
        p_email: credentials.email,
        p_first_name: credentials.firstName,
        p_last_name: credentials.lastName,
        p_phone: credentials.phone || null,
        p_avatar: null,
        p_role: credentials.role || 'user',
        p_is_active: true,
        p_email_verified: false,
      });

      if (profileError) {
        return {
          user: null,
          error: 'Failed to create user profile',
        };
      }

      const user = transformUser(authData.user);

      // Invalidate auth queries
      await queryClient.invalidateQueries({
        queryKey: queryKeys.auth.all,
      });

      return {
        user: user ? { ...user, accessToken: authData.session?.access_token } : null,
        error: null,
        message: authData.user && !authData.session
          ? 'Please check your email to confirm your account'
          : undefined,
      };
    },
  });
};

// Sign out mutation
export const useSignOut = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (): Promise<void> => {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      // Clear all auth-related queries
      await queryClient.resetQueries({
        queryKey: queryKeys.auth.all,
      });
    },
  });
};

