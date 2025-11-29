'use client';

import Link from 'next/link';
import { Bell, Search, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks';

export const HeaderActions = () => {
  const { data: user, isLoading } = useAuth();

  return (
    <div className='hidden items-center space-x-3 md:flex'>
      {/* Search Input */}
      <div className='relative'>
        <input
          type='text'
          placeholder='Search'
          className='w-64 rounded-lg border border-gray-300 px-4 py-2 pr-4 pl-10 text-sm focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
        <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
      </div>

      {/* Notification Bell */}
      <Button variant='ghost' size='sm' className='p-2'>
        <Bell className='h-4 w-4 text-gray-600' />
      </Button>

      {isLoading ? (
        <div className='h-8 w-20 animate-pulse rounded bg-gray-200' />
      ) : user ? (
        <>
          {/* User Menu */}
          <Link href='/dashboard'>
            <Button variant='outline' size='sm' className='px-4 py-2'>
              <User className='mr-2 h-4 w-4' />
              {user.firstName}
            </Button>
          </Link>
        </>
      ) : (
        <>
      {/* Sign In Button */}
          <Link href='/login'>
      <Button variant='outline' size='sm' className='px-4 py-2'>
        <User className='mr-2 h-4 w-4' />
        Sign In
      </Button>
          </Link>

      {/* Get Started Button */}
          <Link href='/signup'>
      <Button size='sm' className='px-4 py-2'>
        Get Started
      </Button>
          </Link>
        </>
      )}
    </div>
  );
};
