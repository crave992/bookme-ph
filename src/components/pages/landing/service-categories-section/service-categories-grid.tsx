'use client';

import { useCallback } from 'react';

import { ServiceCategoryCard } from '@/components/service-category-card';
import { ServiceCategory } from '@/lib/types';

interface ServiceCategoriesGridProps {
  categories: ServiceCategory[];
}

export const ServiceCategoriesGrid = ({
  categories,
}: ServiceCategoriesGridProps) => {
  const handleCategoryClick = useCallback((category: ServiceCategory) => {
    console.log('Category clicked:', category);
    // TODO: Navigate to category page
  }, []);

  return (
    <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
      {categories.map(category => (
        <ServiceCategoryCard
          key={category.id}
          category={category}
          onClick={handleCategoryClick}
        />
      ))}
    </div>
  );
};
