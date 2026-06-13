'use client';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Analytics</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Deep dive into your trading performance</p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Placeholder Cards */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-12 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <p className="text-slate-600 dark:text-slate-400">Chart placeholder</p>
              <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Recharts integration coming soon</p>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Table */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Monthly Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">Month</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">Trades</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">Win Rate</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">P&L</th>
              </tr>
            </thead>
            <tbody>
              {[
                { month: 'January', trades: 15, winRate: '60%', pnl: '+$1,250' },
                { month: 'February', trades: 12, winRate: '67%', pnl: '+$2,100' },
                { month: 'March', trades: 18, winRate: '56%', pnl: '+$890' },
              ].map((row) => (
                <tr
                  key={row.month}
                  className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{row.month}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.trades}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.winRate}</td>
                  <td className="px-4 py-3 font-semibold text-success-600">{row.pnl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
