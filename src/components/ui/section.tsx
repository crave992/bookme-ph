import { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: 'white' | 'gray' | 'blue';
}

const backgroundVariants = {
  white: 'bg-white',
  gray: 'bg-gray-50',
  blue: 'bg-blue-50',
};

export const Section = ({
  children,
  className,
  background = 'white',
}: SectionProps) => {
  return (
    <section className={cn('py-16', backgroundVariants[background], className)}>
      {children}
    </section>
  );
};
