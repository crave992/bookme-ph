import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  className?: string;
  theme?: 'light' | 'dark';
}

export const SectionHeader = ({
  title,
  subtitle,
  className = '',
  theme = 'light',
}: SectionHeaderProps) => {
  return (
    <div className={cn('text-center', className)}>
      <h2
        className={cn(
          'mb-4 text-3xl font-bold md:text-4xl',
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          'mx-auto max-w-2xl text-lg',
          theme === 'dark' ? 'text-blue-100' : 'text-gray-600'
        )}
      >
        {subtitle}
      </p>
    </div>
  );
};
