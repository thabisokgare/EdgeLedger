import {
  BookOpen,
  TrendingUp,
  BarChart3,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Trade Journal',
    description:
      'Record every trade with entry, exit, and analysis. Build a comprehensive trading history.',
  },
  {
    icon: TrendingUp,
    title: 'TradingView Integration',
    description:
      'View charts directly in EdgeLedger. Analyze setups and patterns with interactive charts.',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description:
      'Win rate, PnL curves, drawdown analysis. Real-time metrics to track your progress.',
  },
  {
    icon: Zap,
    title: 'AI Trade Insights',
    description:
      'Get personalized insights about trading behavior. Identify patterns and mistakes.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            Powerful Features
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Everything you need to track, analyze, and improve your trading.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-lg border border-slate-200 dark:border-slate-800 hover:shadow-lg dark:hover:bg-slate-900/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
