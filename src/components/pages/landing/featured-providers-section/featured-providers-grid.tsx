'use client';

import { useCallback } from 'react';

import { ServiceProviderCard } from '@/components/service-provider-card';
import { ServiceProvider } from '@/lib/types';

interface FeaturedProvidersGridProps {
  providers: ServiceProvider[];
}

export const FeaturedProvidersGrid = ({
  providers,
}: FeaturedProvidersGridProps) => {
  const handleBookService = useCallback((serviceProvider: ServiceProvider) => {
    console.log('Book service:', serviceProvider);
    // TODO: Navigate to booking page
  }, []);

  return (
    <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
      {providers.map(provider => (
        <ServiceProviderCard
          key={provider.id}
          serviceProvider={provider}
          onBook={handleBookService}
        />
      ))}
    </div>
  );
};
