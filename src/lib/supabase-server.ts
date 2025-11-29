import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

// Supabase Emulator configuration
const isEmulator = process.env.NEXT_PUBLIC_SUPABASE_EMULATOR === 'true';
const supabaseUrl = isEmulator
  ? process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_URL ?? 'http://localhost:54321'
  : process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://your-project.supabase.co';
const supabaseAnonKey = isEmulator
  ? process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_ANON_KEY ??
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'
  : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'your-anon-key';

// Server component Supabase client (for Server Components and Server Actions)
export const createSupabaseServerClient = async () => {
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch (error) {
          // The `setAll` method was called from a Server Component.
          // This can be ignored if you have middleware refreshing user sessions.
        }
      },
    },
  });
};
