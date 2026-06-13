import { cn } from '@/lib/cn';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';

interface AlertProps {
  type?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

export default function Alert({ type = 'info', title, message, dismissible = true, onDismiss, className }: AlertProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  if (!isVisible) return null;

  const typeClasses = {
    info: 'bg-primary-50 text-primary-800 border-primary-200 dark:bg-primary-900/20 dark:border-primary-800 dark:text-primary-200',
    success: 'bg-success-50 text-success-800 border-success-200 dark:bg-success-900/20 dark:border-success-800 dark:text-success-200',
    warning: 'bg-warning-50 text-warning-800 border-warning-200 dark:bg-warning-900/20 dark:border-warning-800 dark:text-warning-200',
    error: 'bg-danger-50 text-danger-800 border-danger-200 dark:bg-danger-900/20 dark:border-danger-800 dark:text-danger-200',
  };

  const iconMap = {
    info: <Info className="w-5 h-5" />,
    success: <CheckCircle className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
  };

  return (
    <div
      className={cn(
        'flex gap-3 rounded-base border p-4',
        typeClasses[type],
        className
      )}
      role="alert"
    >
      <div className="flex-shrink-0 mt-0.5">{iconMap[type]}</div>
      <div className="flex-1">
        {title && <p className="font-semibold text-sm mb-1">{title}</p>}
        <p className="text-sm">{message}</p>
      </div>
      {dismissible && (
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 hover:opacity-70 transition-opacity"
          aria-label="Dismiss"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
