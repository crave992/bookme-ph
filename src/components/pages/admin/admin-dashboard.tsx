'use client';

import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { useAdminStats } from '@/hooks/use-admin-stats';

export const AdminDashboard = () => {
  const { data: stats, isLoading } = useAdminStats();

  return (
    <main className='py-8'>
      <Container>
        <Section>
          <div className='mb-8'>
            <h2 className='text-3xl font-bold text-gray-900 mb-2'>
              Dashboard Overview
            </h2>
            <p className='text-gray-600'>
              Manage your BookMe.Ph platform from this central dashboard.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
            <Card className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-gray-600'>
                    Total Users
                  </p>
                  <p className='text-2xl font-bold text-gray-900'>
                    {isLoading ? '...' : stats?.totalUsers.toLocaleString() ?? 0}
                  </p>
                </div>
                <div className='p-3 bg-blue-100 rounded-full'>
                  <svg
                    className='w-6 h-6 text-blue-600'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z'
                    />
                  </svg>
                </div>
              </div>
            </Card>

            <Card className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-gray-600'>
                    Service Providers
                  </p>
                  <p className='text-2xl font-bold text-gray-900'>
                    {isLoading ? '...' : stats?.totalServiceProviders.toLocaleString() ?? 0}
                  </p>
                </div>
                <div className='p-3 bg-green-100 rounded-full'>
                  <svg
                    className='w-6 h-6 text-green-600'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6'
                    />
                  </svg>
                </div>
              </div>
            </Card>

            <Card className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-gray-600'>
                    Total Bookings
                  </p>
                  <p className='text-2xl font-bold text-gray-900'>
                    {isLoading ? '...' : stats?.totalBookings.toLocaleString() ?? 0}
                  </p>
                </div>
                <div className='p-3 bg-yellow-100 rounded-full'>
                  <svg
                    className='w-6 h-6 text-yellow-600'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
                    />
                  </svg>
                </div>
              </div>
            </Card>

            <Card className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-gray-600'>Revenue</p>
                  <p className='text-2xl font-bold text-gray-900'>
                    {isLoading
                      ? '...'
                      : `₱${(stats?.totalRevenue ?? 0).toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`}
                  </p>
                </div>
                <div className='p-3 bg-purple-100 rounded-full'>
                  <svg
                    className='w-6 h-6 text-purple-600'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1'
                    />
                  </svg>
                </div>
              </div>
            </Card>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <Card className='p-6'>
              <h3 className='text-lg font-semibold text-gray-900 mb-4'>
                Quick Actions
              </h3>
              <div className='space-y-3'>
                <button className='w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors'>
                  <div className='font-medium text-gray-900'>Manage Users</div>
                  <div className='text-sm text-gray-600'>
                    View and manage user accounts
                  </div>
                </button>
                <button className='w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors'>
                  <div className='font-medium text-gray-900'>
                    Service Providers
                  </div>
                  <div className='text-sm text-gray-600'>
                    Manage service provider profiles
                  </div>
                </button>
                <button className='w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors'>
                  <div className='font-medium text-gray-900'>Bookings</div>
                  <div className='text-sm text-gray-600'>
                    View and manage bookings
                  </div>
                </button>
                <button className='w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors'>
                  <div className='font-medium text-gray-900'>Reports</div>
                  <div className='text-sm text-gray-600'>
                    Generate platform reports
                  </div>
                </button>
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
                      New user registration
                    </p>
                    <p className='text-xs text-gray-600'>2 minutes ago</p>
                  </div>
                </div>
                <div className='flex items-center space-x-3 p-3 bg-gray-50 rounded-lg'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
                  <div className='flex-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      Service provider approved
                    </p>
                    <p className='text-xs text-gray-600'>15 minutes ago</p>
                  </div>
                </div>
                <div className='flex items-center space-x-3 p-3 bg-gray-50 rounded-lg'>
                  <div className='w-2 h-2 bg-yellow-500 rounded-full'></div>
                  <div className='flex-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      New booking created
                    </p>
                    <p className='text-xs text-gray-600'>1 hour ago</p>
                  </div>
                </div>
                <div className='flex items-center space-x-3 p-3 bg-gray-50 rounded-lg'>
                  <div className='w-2 h-2 bg-purple-500 rounded-full'></div>
                  <div className='flex-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      Payment processed
                    </p>
                    <p className='text-xs text-gray-600'>2 hours ago</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Section>
      </Container>
    </main>
  );
};
