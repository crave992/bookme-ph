'use client';

import { useId } from 'react';

import { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

interface SharedInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  iconClassName?: string;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  variant?: 'default' | 'outlined' | 'filled';
  size?: 'sm' | 'md' | 'lg';
}

export const SharedInput = ({
  label,
  error,
  helperText,
  icon: Icon,
  iconPosition = 'left',
  iconClassName,
  containerClassName,
  labelClassName,
  inputClassName,
  variant = 'default',
  size = 'md',
  className,
  id,
  ...props
}: SharedInputProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const baseInputClasses =
    'block w-full rounded-lg border text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500';

  const variantClasses = {
    default: 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
    outlined:
      'border-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500',
    filled:
      'border-gray-300 bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-blue-500',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  };

  const iconSizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const iconPositionClasses = {
    sm: iconPosition === 'left' ? 'left-2.5' : 'right-2.5',
    md: iconPosition === 'left' ? 'left-3' : 'right-3',
    lg: iconPosition === 'left' ? 'left-3.5' : 'right-3.5',
  };

  const iconPaddingClasses = {
    sm: Icon ? (iconPosition === 'left' ? 'pl-8' : 'pr-8') : '',
    md: Icon ? (iconPosition === 'left' ? 'pl-10' : 'pr-10') : '',
    lg: Icon ? (iconPosition === 'left' ? 'pl-12' : 'pr-12') : '',
  };

  const inputClasses = cn(
    baseInputClasses,
    variantClasses[variant],
    sizeClasses[size],
    iconPaddingClasses[size],
    error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
    inputClassName,
    className
  );

  const iconClasses = cn(
    'pointer-events-none absolute text-gray-400 select-none',
    iconPositionClasses[size],
    'top-1/2 -translate-y-1/2',
    iconSizeClasses[size],
    iconClassName
  );

  return (
    <div className={cn('w-full', containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            'mb-1 block text-sm font-medium text-gray-700',
            labelClassName
          )}
        >
          {label}
        </label>
      )}

      <div className='relative'>
        <input id={inputId} className={inputClasses} {...props} />

        {Icon && <Icon className={iconClasses} />}
      </div>

      {error && (
        <p className='mt-1 text-sm text-red-600' role='alert'>
          {error}
        </p>
      )}

      {helperText && !error && (
        <p className='mt-1 text-sm text-gray-500'>{helperText}</p>
      )}
    </div>
  );
};
