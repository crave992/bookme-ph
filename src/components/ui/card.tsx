import { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div className={cn('rounded-xl border bg-white shadow-sm', className)}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }: CardHeaderProps) => {
  return <div className={cn('p-6 pb-0', className)}>{children}</div>;
};

export const CardContent = ({ children, className }: CardContentProps) => {
  return <div className={cn('p-6 pt-0', className)}>{children}</div>;
};

export const CardFooter = ({ children, className }: CardFooterProps) => {
  return <div className={cn('p-6 pt-0', className)}>{children}</div>;
};
