'use client';

import { SectionHeader } from '@/components/common/section-header';
import { Container } from '@/components/ui/container';
import { ServiceProviderCardSkeleton } from '@/components/ui/loading';
import { Section } from '@/components/ui/section';
import { useServiceProviders } from '@/hooks/use-service-data';

import { FeaturedProvidersGrid } from './featured-providers-grid';
import { ViewAllButton } from './view-all-button';

export const FeaturedProvidersSection = () => {
  const {
    data: providers = [],
    isLoading,
    error,
  } = useServiceProviders({ limit: 6 });

  if (error) {
    return (
      <Section background='gray'>
        <Container>
          <SectionHeader
            title='Featured Service Providers'
            subtitle='Top-rated professionals ready to help you'
          />
          <div className='py-8 text-center'>
            <p className='text-red-600'>
              Failed to load service providers. Please try again later.
            </p>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section background='gray'>
      <Container>
        <SectionHeader
          title='Featured Service Providers'
          subtitle='Top-rated professionals ready to help you'
        />
        {isLoading ? (
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {Array.from({ length: 6 }).map((_, index) => (
              <ServiceProviderCardSkeleton key={index} />
            ))}
          </div>
        ) : (
          <FeaturedProvidersGrid providers={providers} />
        )}
        <ViewAllButton />
      </Container>
    </Section>
  );
};
