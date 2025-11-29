import { ReactNode, Suspense } from 'react';

import { Card, CardContent } from '@/components/ui/card';

export const Loading = () => {
  return (
    <div className='flex items-center justify-center'>
      <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600'></div>
    </div>
  );
};

interface LoadingSkeletonProps {
  className?: string;
}

export const LoadingSkeleton = ({ className }: LoadingSkeletonProps) => {
  return (
    <div className={`animate-pulse ${className}`}>
      <div className='mb-2 h-4 w-3/4 rounded-lg bg-gray-200'></div>
      <div className='h-4 w-1/2 rounded-lg bg-gray-200'></div>
    </div>
  );
};

interface ServiceProviderCardSkeletonProps {
  className?: string;
}

export const ServiceProviderCardSkeleton = ({
  className,
}: ServiceProviderCardSkeletonProps) => {
  return (
    <Card className={className}>
      <div className='h-48 animate-pulse bg-gray-200'></div>
      <CardContent className='p-6'>
        <div className='space-y-3'>
          <div className='h-4 w-3/4 animate-pulse rounded bg-gray-200'></div>
          <div className='h-3 w-1/2 animate-pulse rounded bg-gray-200'></div>
          <div className='h-3 w-full animate-pulse rounded bg-gray-200'></div>
          <div className='h-3 w-2/3 animate-pulse rounded bg-gray-200'></div>
          <div className='h-8 w-full animate-pulse rounded bg-gray-200'></div>
        </div>
      </CardContent>
    </Card>
  );
};

interface LazyWrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export const LazyWrapper = ({ children, fallback }: LazyWrapperProps) => {
  return (
    <Suspense fallback={fallback ?? <LoadingSkeleton />}>{children}</Suspense>
  );
};
