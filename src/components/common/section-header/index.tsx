import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeader = ({
  title,
  subtitle,
  theme = 'light',
  className,
}: SectionHeaderProps) => {
  const isDark = theme === 'dark';

  return (
    <div className={cn('mb-12 text-center', className)}>
      <h2
        className={cn(
          'mb-4 text-3xl font-bold',
          isDark ? 'text-white' : 'text-gray-900'
        )}
      >
        {title}
      </h2>
      <p className={cn('text-lg', isDark ? 'text-blue-100' : 'text-gray-600')}>
        {subtitle}
      </p>
    </div>
  );
};
