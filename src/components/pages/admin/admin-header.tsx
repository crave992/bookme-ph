'use client';

import Image from 'next/image';

import { Container } from '@/components/ui/container';
import { AuthUser } from '@/lib/types';
import { useSignOut } from '@/hooks';

interface AdminHeaderProps {
  user: AuthUser;
}

export const AdminHeader = ({ user }: AdminHeaderProps) => {
  const signOut = useSignOut();

  const handleLogout = async () => {
    try {
      await signOut.mutateAsync();
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className='bg-white shadow-sm border-b'>
      <Container>
        <div className='flex items-center justify-between h-16'>
          <div className='flex items-center space-x-4'>
            <h1 className='text-2xl font-bold text-gray-900'>
              Admin Dashboard
            </h1>
            <span className='text-sm text-gray-500'>BookMe.Ph</span>
          </div>
          <div className='flex items-center space-x-4'>
            <div className='flex items-center space-x-2'>
              {user.avatar && (
                <Image
                  src={user.avatar}
                  alt={`${user.firstName} ${user.lastName}`}
                  width={32}
                  height={32}
                  className='w-8 h-8 rounded-full'
                />
              )}
              <div className='text-sm'>
                <div className='font-medium text-gray-900'>
                  {user.firstName} {user.lastName}
                </div>
                <div className='text-gray-500 capitalize'>{user.role}</div>
              </div>
            </div>
            <button
              onClick={() => { void handleLogout(); }}
              disabled={signOut.isPending}
              className='px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {signOut.isPending ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
};
