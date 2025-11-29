import { Card, CardContent } from '@/components/ui/card';
import { ServiceCategory } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ServiceCategoryCardProps {
  category: ServiceCategory;
  onClick?: (category: ServiceCategory) => void;
  className?: string;
}

export const ServiceCategoryCard = ({
  category,
  onClick,
  className,
}: ServiceCategoryCardProps) => {
  const handleClick = () => {
    onClick?.(category);
  };

  return (
    <div
      className={cn(
        'cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg',
        className
      )}
      onClick={handleClick}
      role='button'
      tabIndex={0}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      aria-label={`View ${category.name} services`}
    >
      <Card>
        <CardContent className='p-6 text-center'>
          <div
            className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-2xl'
            style={{ backgroundColor: `${category.color}20` }}
          >
            <span style={{ color: category.color }}>{category.icon}</span>
          </div>
          <h3 className='mb-2 text-lg font-semibold text-gray-900'>
            {category.name}
          </h3>
          <p className='text-sm text-gray-600'>
            Professional {category.name.toLowerCase()} services
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
