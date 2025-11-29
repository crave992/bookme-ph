import { LucideIcon } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const FeatureCard = ({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) => {
  return (
    <Card className='border-0 bg-white text-center shadow-lg transition-shadow duration-300 hover:shadow-xl'>
      <CardContent className='p-6'>
        <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100'>
          <Icon className='h-6 w-6 text-blue-600' />
        </div>

        <h3 className='mb-3 text-lg font-semibold text-gray-900'>{title}</h3>

        <p className='text-sm leading-relaxed text-gray-600'>{description}</p>
      </CardContent>
    </Card>
  );
};
