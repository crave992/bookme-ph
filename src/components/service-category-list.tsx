'use client';

import { memo, useMemo } from 'react';

import { ServiceCategoryCard } from '@/components/service-category-card';
import { ServiceCategory } from '@/lib/types';

interface ServiceCategoryListProps {
  categories: ServiceCategory[];
  onClick?: (category: ServiceCategory) => void;
  className?: string;
}

export const ServiceCategoryList = memo(
  ({ categories, onClick, className }: ServiceCategoryListProps) => {
    const memoizedCategories = useMemo(() => categories, [categories]);

    return (
      <div
        className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ${className}`}
      >
        {memoizedCategories.map(category => (
          <ServiceCategoryCard
            key={category.id}
            category={category}
            onClick={onClick}
          />
        ))}
      </div>
    );
  }
);

ServiceCategoryList.displayName = 'ServiceCategoryList';
