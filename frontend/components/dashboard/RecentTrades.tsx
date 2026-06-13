import Link from 'next/link';
import { ROUTES } from '@/lib/constants';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import { formatCurrency, formatDate, getPnLColor } from '@/lib/utils';

interface Trade {
  id: string;
  symbol: string;
  direction: string;
  entryPrice: number;
  exitPrice?: number;
  entryDate: string;
  pnl?: number;
  status: string;
}

interface RecentTradesProps {
  trades: Trade[];
  loading?: boolean;
}

export default function RecentTrades({ trades = [], loading = false }: RecentTradesProps) {
  if (loading) {
    return (
      <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Recent Trades
        </h3>
        <div className="animate-pulse space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-slate-200 dark:bg-slate-800 rounded-base"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Recent Trades
        </h3>
        <Link href={ROUTES.TRADES}>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </Link>
      </div>

      {trades.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-600 dark:text-slate-400">No trades yet</p>
          <Link href={ROUTES.ADD_TRADE}>
            <Button size="sm" className="mt-4">
              Add Your First Trade
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {trades.slice(0, 5).map((trade) => (
            <Link key={trade.id} href={ROUTES.TRADE_DETAIL(trade.id)}>
              <div className="p-4 rounded-base border border-slate-200 dark:border-slate-800 hover:border-primary-600 dark:hover:border-primary-600 transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {trade.symbol}
                      </span>
                      <Badge variant={trade.direction === 'BUY' ? 'info' : 'warning'}>
                        {trade.direction}
                      </Badge>
                      <Badge variant={getPnLColor(trade.pnl)}>
                        {trade.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {formatDate(trade.entryDate)}
                    </p>
                  </div>
                  {trade.pnl !== undefined && (
                    <div className={`text-right font-semibold ${getPnLColor(trade.pnl) === 'success' ? 'text-success-600' : 'text-danger-600'}`}>
                      {formatCurrency(trade.pnl)}
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
