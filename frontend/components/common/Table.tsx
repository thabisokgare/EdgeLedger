import { cn } from '@/lib/cn';

interface TableProps {
  columns: {
    key: string;
    label: string;
    className?: string;
  }[];
  data: any[];
  rowClassName?: string;
  onRowClick?: (row: any) => void;
}

export default function Table({ columns, data, rowClassName, onRowClick }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn('px-6 py-3 text-left font-semibold text-slate-900 dark:text-white', col.className)}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={idx}
                className={cn(
                  'border-b border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/50 transition-colors',
                  onRowClick && 'cursor-pointer',
                  rowClassName
                )}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((col) => (
                  <td key={`${idx}-${col.key}`} className="px-6 py-4 text-slate-700 dark:text-slate-300">
                    {row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
