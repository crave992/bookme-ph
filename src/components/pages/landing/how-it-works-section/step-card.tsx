import { LucideIcon } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

interface StepCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  bgColor: string;
  iconColor: string;
}

export const StepCard = ({
  icon: Icon,
  title,
  description,
  iconColor,
}: Omit<StepCardProps, 'bgColor'>) => {
  return (
    <Card className='border-0 text-center shadow-lg transition-shadow duration-300 hover:shadow-xl'>
      <CardContent className='p-8'>
        <div className='mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100'>
          <Icon className={`h-8 w-8 ${iconColor}`} />
        </div>

        <h3 className='mb-4 text-xl font-semibold text-gray-900'>{title}</h3>

        <p className='leading-relaxed text-gray-600'>{description}</p>
      </CardContent>
    </Card>
  );
};
