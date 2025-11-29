'use client';

import { useEffect } from 'react';

import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';

import { Loading } from '@/components/ui/loading';
import { supabase } from '@/lib/supabase';
import { queryKeys } from '@/lib/query-keys';

export const OAuthCallback = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Get the session from the URL
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          console.error('Auth callback error:', error);
          router.push('/login?error=auth_failed');
          return;
        }

        if (data.session?.user) {
          // Check if user profile exists
          const { error: profileError } = await supabase
            .from('users')
            .select('*')
            .eq('id', data.session.user.id)
            .single();

          if (profileError && profileError.code === 'PGRST116') {
            // User profile doesn't exist, create one
            // Create user profile using RPC function (bypasses RLS)
            const user = data.session.user;
            const userMetadata = user.user_metadata as {
              first_name?: string;
              last_name?: string;
              full_name?: string;
              avatar_url?: string;
              picture?: string;
            } | null;
            
            const fullName = userMetadata?.full_name ?? '';
            const nameParts = fullName.split(' ');
            const firstName = userMetadata?.first_name ?? nameParts[0] ?? '';
            const lastName = userMetadata?.last_name ?? nameParts.slice(1).join(' ') ?? '';
            
            const { error: insertError } = await supabase.rpc('insert_user_profile', {
              p_id: user.id,
              p_email: user.email ?? '',
              p_first_name: firstName,
              p_last_name: lastName,
              p_phone: null,
              p_avatar: userMetadata?.avatar_url ?? userMetadata?.picture ?? null,
              p_role: 'user',
              p_is_active: true,
              p_email_verified: user.email_confirmed_at !== null,
            });

            if (insertError) {
              console.error('Error creating user profile:', insertError);
              router.push('/login?error=profile_creation_failed');
              return;
            }
          } else if (profileError) {
            console.error('Error fetching user profile:', profileError);
            router.push('/login?error=profile_fetch_failed');
            return;
          }

          // Invalidate auth queries to refetch user data
          await queryClient.invalidateQueries({
            queryKey: queryKeys.auth.all,
          });

          // Redirect to dashboard
          router.push('/dashboard');
          router.refresh();
        } else {
          router.push('/login?error=no_session');
        }
      } catch (error) {
        console.error('Unexpected error in auth callback:', error);
        router.push('/login?error=unexpected_error');
      }
    };

    void handleAuthCallback();
  }, [router, queryClient]);

  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
      <div className='text-center'>
        <Loading />
        <p className='mt-4 text-gray-600'>Completing authentication...</p>
      </div>
    </div>
  );
};
