'use client';

import { memo, useMemo } from 'react';

import { ServiceProviderCard } from '@/components/service-provider-card';
import { ServiceProvider } from '@/lib/types';

interface ServiceProviderListProps {
  serviceProviders: ServiceProvider[];
  onBook?: (serviceProvider: ServiceProvider) => void;
  className?: string;
}

export const ServiceProviderList = memo(
  ({ serviceProviders, onBook, className }: ServiceProviderListProps) => {
    const memoizedProviders = useMemo(
      () => serviceProviders,
      [serviceProviders]
    );

    return (
      <div
        className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ${
          className ?? ''
        }`}
      >
        {memoizedProviders.map(provider => (
          <ServiceProviderCard
            key={provider.id}
            serviceProvider={provider}
            onBook={onBook}
          />
        ))}
      </div>
    );
  }
);

ServiceProviderList.displayName = 'ServiceProviderList';
