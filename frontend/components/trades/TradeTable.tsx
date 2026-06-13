'use client';

import { Trade } from '@/lib/types';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants';
import { Edit2, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate, calculatePnLPercent, getPnLColor } from '@/lib/utils';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';

interface TradeTableProps {
  trades: Trade[];
  loading?: boolean;
  onDelete?: (id: string) => void;
}

export default function TradeTable({ trades = [], loading = false, onDelete }: TradeTableProps) {
  if (loading) {
    return (
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="animate-pulse divide-y divide-slate-200 dark:divide-slate-800">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-slate-100 dark:bg-slate-800"></div>
          ))}
        </div>
      </div>
    );
  }

  if (trades.length === 0) {
    return (
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-8 text-center">
        <p className="text-slate-600 dark:text-slate-400 mb-4">No trades found</p>
        <Link href={ROUTES.ADD_TRADE}>
          <Button>Add Your First Trade</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
            <th className="px-6 py-3 text-left font-semibold text-slate-900 dark:text-white">
              Symbol
            </th>
            <th className="px-6 py-3 text-left font-semibold text-slate-900 dark:text-white">
              Direction
            </th>
            <th className="px-6 py-3 text-left font-semibold text-slate-900 dark:text-white">
              Entry
            </th>
            <th className="px-6 py-3 text-left font-semibold text-slate-900 dark:text-white">
              Exit
            </th>
            <th className="px-6 py-3 text-left font-semibold text-slate-900 dark:text-white">
              PnL
            </th>
            <th className="px-6 py-3 text-left font-semibold text-slate-900 dark:text-white">
              Status
            </th>
            <th className="px-6 py-3 text-right font-semibold text-slate-900 dark:text-white">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade) => {
            const pnlPercent = trade.pnl && trade.exitPrice ? calculatePnLPercent(trade.entryPrice, trade.exitPrice) : 0;
            const pnlColor = getPnLColor(trade.pnl);

            return (
              <tr
                key={trade.id}
                className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
              >
                <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">
                  {trade.symbol}
                </td>
                <td className="px-6 py-4">
                  <Badge variant={trade.direction === 'BUY' ? 'info' : 'warning'}>
                    {trade.direction}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                  {formatCurrency(trade.entryPrice)}
                </td>
                <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                  {trade.exitPrice ? formatCurrency(trade.exitPrice) : '-'}
                </td>
                <td
                  className={`px-6 py-4 font-semibold ${
                    pnlColor === 'success' ? 'text-success-600' : pnlColor === 'danger' ? 'text-danger-600' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {trade.pnl ? `${formatCurrency(trade.pnl)} (${pnlPercent.toFixed(2)}%)` : '-'}
                </td>
                <td className="px-6 py-4">
                  <Badge variant={trade.status === 'CLOSED' ? 'success' : trade.status === 'OPEN' ? 'info' : 'warning'}>
                    {trade.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                  <Link href={ROUTES.EDIT_TRADE(trade.id)}>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-base transition-colors">
                      <Edit2 className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                    </button>
                  </Link>
                  {onDelete && (
                    <button
                      onClick={() => onDelete(trade.id)}
                      className="p-2 hover:bg-danger-100 dark:hover:bg-danger-900/20 rounded-base transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-danger-600 dark:text-danger-400" />
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
