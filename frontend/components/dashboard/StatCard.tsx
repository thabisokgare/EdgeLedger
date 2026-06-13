import { StatCardProps } from '@/lib/types';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  type = 'default',
  trend,
}: StatCardProps) {
  const bgColor = {
    default: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800',
    success: 'bg-success-50 dark:bg-success-900/10 border-success-200 dark:border-success-800',
    danger: 'bg-danger-50 dark:bg-danger-900/10 border-danger-200 dark:border-danger-800',
    warning: 'bg-warning-50 dark:bg-warning-900/10 border-warning-200 dark:border-warning-800',
  };

  const textColor = {
    default: 'text-slate-900 dark:text-white',
    success: 'text-success-600 dark:text-success-400',
    danger: 'text-danger-600 dark:text-danger-400',
    warning: 'text-warning-600 dark:text-warning-400',
  };

  const trendColor = trend === 'up' ? 'text-success-600' : trend === 'down' ? 'text-danger-600' : '';

  return (
    <div className={cn('p-6 rounded-lg border', bgColor[type])}>
      <div className="flex items-start justify-between mb-4">
        <div className={cn('p-3 rounded-lg bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400')}>
          {Icon}
        </div>
        {change !== undefined && (
          <div className={cn('flex items-center gap-1 text-sm font-semibold', trendColor)}>
            {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : trend === 'down' ? <TrendingDown className="w-4 h-4" /> : null}
            {change > 0 ? '+' : ''}{change.toFixed(1)}%
          </div>
        )}
      </div>
      <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
      <p className={cn('text-2xl md:text-3xl font-bold', textColor[type])}>{value}</p>
    </div>
  );
}
