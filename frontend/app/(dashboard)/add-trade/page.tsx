'use client';

import { useRouter } from 'next/navigation';
import TradeForm from '@/components/trades/TradeForm';
import { ROUTES } from '@/lib/constants';

export default function AddTradePage() {
  const router = useRouter();

  const handleSubmit = async (data: any) => {
    // Mock submission - in real app, this would call API
    await new Promise((resolve) => setTimeout(resolve, 500));
    router.push(ROUTES.TRADES);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Add Trade</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Record a new trade in your journal</p>
      </div>

      {/* Form Container */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <TradeForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
