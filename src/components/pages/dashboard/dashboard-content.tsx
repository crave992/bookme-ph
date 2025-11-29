'use client';

import Link from 'next/link';

import { LogOut } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { useAuth, useBookings, useSignOut } from '@/hooks';
import type { AuthUser } from '@/lib/types';

interface DashboardContentProps {
  user: AuthUser;
}

export const DashboardContent = ({ user }: DashboardContentProps) => {
  const { data: currentUser } = useAuth();
  const { data: bookings, isLoading: bookingsLoading } = useBookings({
    userId: user.id,
  });
  const signOut = useSignOut();

  // Use current user from hook if available, otherwise fallback to prop
  const displayUser = currentUser ?? user;

  const handleLogout = async () => {
    try {
      await signOut.mutateAsync();
      // Use window.location for full page reload to clear session
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      <Container className='py-8'>
        <div className='mb-8 flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>
              Welcome back, {displayUser.firstName}!
            </h1>
            <p className='text-gray-600'>
              Manage your BookMe.Ph account and services
            </p>
          </div>
          <Button
            variant='outline'
            onClick={() => {
              void handleLogout();
            }}
            disabled={signOut.isPending}
            className='flex items-center gap-2'
          >
            <LogOut className='h-4 w-4' />
            {signOut.isPending ? 'Logging out...' : 'Logout'}
          </Button>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          <Card className='p-6'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Account Info
            </h3>
            <div className='space-y-2'>
              <p className='text-sm text-gray-600'>
                <span className='font-medium'>Name:</span>{' '}
                {displayUser.firstName} {displayUser.lastName}
              </p>
              <p className='text-sm text-gray-600'>
                <span className='font-medium'>Email:</span> {displayUser.email}
              </p>
              <p className='text-sm text-gray-600'>
                <span className='font-medium'>Role:</span>{' '}
                <span className='capitalize'>{displayUser.role}</span>
              </p>
              <p className='text-sm text-gray-600'>
                <span className='font-medium'>Status:</span>
                <span
                  className={`ml-1 ${displayUser.isActive ? 'text-green-600' : 'text-red-600'}`}
                >
                  {displayUser.isActive ? 'Active' : 'Inactive'}
                </span>
              </p>
            </div>
          </Card>

          <Card className='p-6'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Quick Actions
            </h3>
            <div className='space-y-3'>
              <Link
                href='/profile'
                className='block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors'
              >
                <div className='font-medium text-gray-900'>Update Profile</div>
                <div className='text-sm text-gray-600'>
                  Manage your personal information
                </div>
              </Link>
              <Link
                href='/bookings'
                className='block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors'
              >
                <div className='font-medium text-gray-900'>
                  My Bookings (
                  {bookingsLoading ? '...' : (bookings?.length ?? 0)})
                </div>
                <div className='text-sm text-gray-600'>
                  View and manage your bookings
                </div>
              </Link>
              {displayUser.role === 'provider' && (
                <Link
                  href='/provider/dashboard'
                  className='block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors'
                >
                  <div className='font-medium text-gray-900'>
                    Provider Dashboard
                  </div>
                  <div className='text-sm text-gray-600'>
                    Manage your services
                  </div>
                </Link>
              )}
            </div>
          </Card>

          <Card className='p-6'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              Recent Activity
            </h3>
            <div className='space-y-3'>
              <div className='flex items-center space-x-3 p-3 bg-gray-50 rounded-lg'>
                <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                <div className='flex-1'>
                  <p className='text-sm font-medium text-gray-900'>
                    Account created
                  </p>
                  <p className='text-xs text-gray-600'>
                    {new Date(displayUser.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              {displayUser.lastLogin && (
                <div className='flex items-center space-x-3 p-3 bg-gray-50 rounded-lg'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
                  <div className='flex-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      Last login
                    </p>
                    <p className='text-xs text-gray-600'>
                      {new Date(displayUser.lastLogin).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )}
              {bookings && bookings.length > 0 && (
                <div className='flex items-center space-x-3 p-3 bg-gray-50 rounded-lg'>
                  <div className='w-2 h-2 bg-yellow-500 rounded-full'></div>
                  <div className='flex-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      Recent booking
                    </p>
                    <p className='text-xs text-gray-600'>
                      {new Date(bookings[0].createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
};
