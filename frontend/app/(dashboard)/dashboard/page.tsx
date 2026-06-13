'use client';

import { useTrades } from '@/hooks/useTrades';
import StatCard from '@/components/dashboard/StatCard';
import EquityChart from '@/components/dashboard/EquityChart';
import RecentTrades from '@/components/dashboard/RecentTrades';
import { TrendingUp, DollarSign, Target, Zap } from 'lucide-react';

export default function DashboardPage() {
  const { trades } = useTrades();

  // Calculate stats from trades (mock data)
  const totalTrades = trades.length;
  const winningTrades = trades.filter((t) => t.pnl && t.pnl > 0).length;
  const totalPnL = trades.reduce((sum, t) => sum + (t.pnl || 0), 0);
  const winRate = totalTrades > 0 ? ((winningTrades / totalTrades) * 100).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Track your trading performance at a glance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total P&L"
          value={`$${totalPnL.toFixed(2)}`}
          change={totalPnL >= 0 ? 12.5 : -5.2}
          type={totalPnL >= 0 ? 'success' : 'danger'}
          icon={<DollarSign className="w-5 h-5" />}
        />
        <StatCard
          title="Total Trades"
          value={totalTrades.toString()}
          change={8.2}
          type="default"
          icon={<Target className="w-5 h-5" />}
        />
        <StatCard
          title="Win Rate"
          value={`${winRate}%`}
          change={2.1}
          type="success"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <StatCard
          title="Avg Return"
          value={totalTrades > 0 ? `${(totalPnL / totalTrades).toFixed(2)}%` : '0%'}
          change={5.7}
          type="default"
          icon={<Zap className="w-5 h-5" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <EquityChart />
        </div>
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-600 dark:text-slate-400">Winning Trades</span>
              <span className="font-semibold text-slate-900 dark:text-white">{winningTrades}</span>
            </div>
            <div className="h-px bg-slate-200 dark:bg-slate-800"></div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600 dark:text-slate-400">Losing Trades</span>
              <span className="font-semibold text-slate-900 dark:text-white">{totalTrades - winningTrades}</span>
            </div>
            <div className="h-px bg-slate-200 dark:bg-slate-800"></div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600 dark:text-slate-400">Best Trade</span>
              <span className="font-semibold text-success-600">+15.2%</span>
            </div>
            <div className="h-px bg-slate-200 dark:bg-slate-800"></div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600 dark:text-slate-400">Worst Trade</span>
              <span className="font-semibold text-danger-600">-8.5%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Trades */}
      <RecentTrades />
    </div>
  );
}
