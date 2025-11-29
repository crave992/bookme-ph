'use client';

import { SectionHeader } from '@/components/common/section-header';
import { ServiceCategoriesGrid } from '@/components/pages/landing/service-categories-section/service-categories-grid';
import { Container } from '@/components/ui/container';
import { ServiceProviderCardSkeleton } from '@/components/ui/loading';
import { Section } from '@/components/ui/section';
import { useServiceCategories } from '@/hooks/use-service-data';

export const ServiceCategoriesSection = () => {
  const { data: categories = [], isLoading, error } = useServiceCategories();

  if (error) {
    return (
      <Section>
        <Container>
          <SectionHeader
            title='Popular Service Categories'
            subtitle='Choose from our wide range of professional services'
          />
          <div className='py-8 text-center'>
            <p className='text-red-600'>
              Failed to load service categories. Please try again later.
            </p>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <SectionHeader
          title='Popular Service Categories'
          subtitle='Choose from our wide range of professional services'
        />
        {isLoading ? (
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {Array.from({ length: 6 }).map((_, index) => (
              <ServiceProviderCardSkeleton key={index} />
            ))}
          </div>
        ) : (
          <ServiceCategoriesGrid categories={categories} />
        )}
      </Container>
    </Section>
  );
};
