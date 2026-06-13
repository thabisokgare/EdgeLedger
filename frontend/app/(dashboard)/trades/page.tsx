'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTrades } from '@/hooks/useTrades';
import TradeTable from '@/components/trades/TradeTable';
import Button from '@/components/common/Button';
import { ROUTES } from '@/lib/constants';
import { Plus } from 'lucide-react';

export default function TradesPage() {
  const { trades, loading } = useTrades();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    // Mock delete - in real app, this would call API
    if (confirm('Are you sure you want to delete this trade?')) {
      setDeleteId(id);
      // Remove from local state
      setTimeout(() => setDeleteId(null), 1000);
    }
  };

  const filteredTrades = deleteId ? trades.filter((t) => t.id !== deleteId) : trades;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Trades</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Manage and analyze all your trades</p>
        </div>
        <Link href={ROUTES.ADD_TRADE}>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Trade
          </Button>
        </Link>
      </div>

      {/* Filters - placeholder */}
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by symbol..."
          className="flex-1 rounded-base border border-slate-300 px-3 py-2 text-base dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        />
        <select className="rounded-base border border-slate-300 px-3 py-2 text-base dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
          <option value="">All Statuses</option>
          <option value="OPEN">Open</option>
          <option value="CLOSED">Closed</option>
          <option value="PENDING">Pending</option>
        </select>
      </div>

      {/* Trades Table */}
      <TradeTable trades={filteredTrades} loading={loading} onDelete={handleDelete} />
    </div>
  );
}
