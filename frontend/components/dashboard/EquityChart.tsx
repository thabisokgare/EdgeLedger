export default function EquityChart() {
  return (
    <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        Equity Curve
      </h3>
      <div className="h-64 bg-slate-100 dark:bg-slate-800 rounded-base flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">📈</div>
          <p className="text-slate-600 dark:text-slate-400">
            Equity curve will display here
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
            (Recharts integration ready)
          </p>
        </div>
      </div>
    </div>
  );
}
