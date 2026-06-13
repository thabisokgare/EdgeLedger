'use client';

import { useRouter, useParams } from 'next/navigation';
import { useTrade } from '@/hooks/useTrades';
import TradeForm from '@/components/trades/TradeForm';
import { ROUTES } from '@/lib/constants';
import Spinner from '@/components/common/Spinner';

export default function EditTradePage() {
  const router = useRouter();
  const params = useParams();
  const { trade, loading } = useTrade(params.id as string);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!trade) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 dark:text-slate-400">Trade not found</p>
      </div>
    );
  }

  const handleSubmit = async (data: any) => {
    // Mock submission - in real app, this would call API
    await new Promise((resolve) => setTimeout(resolve, 500));
    router.push(ROUTES.TRADES);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Edit Trade</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Update {trade.symbol} trade details</p>
      </div>

      {/* Form Container */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <TradeForm trade={trade} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
