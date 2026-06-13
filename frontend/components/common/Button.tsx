import React from 'react';
import { cn } from '@/lib/cn';
import { ButtonProps } from '@/lib/types';
import Spinner from './Spinner';

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      primary: 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800',
      secondary: 'bg-slate-200 text-slate-900 hover:bg-slate-300 active:bg-slate-400',
      danger: 'bg-danger-500 text-white hover:bg-danger-600 active:bg-danger-700',
      ghost: 'text-primary-600 hover:bg-slate-100 active:bg-slate-200',
    };

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm h-9 min-w-9',
      md: 'px-4 py-2 text-base h-10 min-w-10',
      lg: 'px-6 py-3 text-base h-11 min-w-11',
    };

    const disabledClasses = disabled || isLoading ? 'opacity-50 cursor-not-allowed' : '';

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-2',
          variantClasses[variant],
          sizeClasses[size],
          disabledClasses,
          className
        )}
        {...props}
      >
        {isLoading && <Spinner size="sm" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
