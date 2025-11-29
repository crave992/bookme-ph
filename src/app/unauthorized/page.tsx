import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export const metadata = {
  title: 'Unauthorized - BookMe.Ph',
  description: 'You do not have permission to access this page',
};

export default function UnauthorizedPage() {
  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
      <Container className='max-w-md text-center'>
        <div className='mb-8'>
          <div className='mx-auto h-24 w-24 text-red-500'>
            <svg fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={1.5}
                d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z'
              />
            </svg>
          </div>
          <h1 className='text-3xl font-bold text-gray-900 mt-4'>
            Access Denied
          </h1>
          <p className='mt-2 text-gray-600'>
            You don&apos;t have permission to access this page.
          </p>
        </div>

        <div className='space-y-4'>
          <Link href='/dashboard'>
            <Button className='w-full'>Go to Dashboard</Button>
          </Link>

          <Link href='/'>
            <Button variant='outline' className='w-full'>
              Return Home
            </Button>
          </Link>
        </div>

        <div className='mt-8 text-sm text-gray-500'>
          If you believe this is an error, please contact support.
        </div>
      </Container>
    </div>
  );
}
