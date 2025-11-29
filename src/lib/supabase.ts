import { createBrowserClient } from '@supabase/ssr';

// Supabase Emulator configuration
const isEmulator = process.env.NEXT_PUBLIC_SUPABASE_EMULATOR === 'true';
const supabaseUrl = isEmulator
  ? process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_URL ?? 'http://localhost:54321'
  : process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://your-project.supabase.co';
const supabaseAnonKey = isEmulator
  ? process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_ANON_KEY ??
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'
  : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'your-anon-key';

// Client-side Supabase client (for browser/client components)
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);

// Client component Supabase client
export const createSupabaseClient = () => createBrowserClient(supabaseUrl, supabaseAnonKey);

// Database types for Supabase
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          first_name: string;
          last_name: string;
          phone?: string;
          avatar?: string;
          role: 'user' | 'admin' | 'manager' | 'superadmin' | 'provider';
          is_active: boolean;
          email_verified: boolean;
          last_login?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          first_name: string;
          last_name: string;
          phone?: string;
          avatar?: string;
          role?: 'user' | 'admin' | 'manager' | 'superadmin' | 'provider';
          is_active?: boolean;
          email_verified?: boolean;
          last_login?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          first_name?: string;
          last_name?: string;
          phone?: string;
          avatar?: string;
          role?: 'user' | 'admin' | 'manager' | 'superadmin' | 'provider';
          is_active?: boolean;
          email_verified?: boolean;
          last_login?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_sessions: {
        Row: {
          id: string;
          user_id: string;
          refresh_token: string;
          expires_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          refresh_token: string;
          expires_at: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          refresh_token?: string;
          expires_at?: string;
          created_at?: string;
        };
      };
      service_providers: {
        Row: {
          id: string;
          user_id: string;
          service_type_id: string;
          title: string;
          description: string;
          hourly_rate: number;
          rating: number;
          review_count: number;
          location: Record<string, unknown>;
          images: string[];
          is_verified: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          service_type_id: string;
          title: string;
          description: string;
          hourly_rate: number;
          rating?: number;
          review_count?: number;
          location: Record<string, unknown>;
          images?: string[];
          is_verified?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          service_type_id?: string;
          title?: string;
          description?: string;
          hourly_rate?: number;
          rating?: number;
          review_count?: number;
          location?: Record<string, unknown>;
          images?: string[];
          is_verified?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          service_provider_id: string;
          date: string;
          start_time: string;
          end_time: string;
          duration: number;
          total_price: number;
          status: string;
          notes?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          service_provider_id: string;
          date: string;
          start_time: string;
          end_time: string;
          duration: number;
          total_price: number;
          status?: string;
          notes?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          service_provider_id?: string;
          date?: string;
          start_time?: string;
          end_time?: string;
          duration?: number;
          total_price?: number;
          status?: string;
          notes?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
