import React from 'react';
import { cn } from '@/lib/cn';
import { InputProps } from '@/lib/types';

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, required, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            {label}
            {required && <span className="text-danger-500 ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full rounded-md border border-slate-300 px-3 py-2 text-base placeholder-slate-400 transition-colors duration-200',
            'focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600',
            'dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500',
            error && 'border-danger-500 focus:ring-danger-500 focus:border-danger-500',
            className
          )}
          {...props}
        />
        {error && <p className="text-sm text-danger-600 dark:text-danger-400 mt-1">{error}</p>}
        {helperText && !error && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
