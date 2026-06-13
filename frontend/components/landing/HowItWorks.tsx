import {
  Plus,
  BarChart3,
  TrendingUp,
  Sparkles,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Plus,
    title: 'Add Trades',
    description:
      'Log your trades with entry price, exit price, date, and analysis notes.',
  },
  {
    number: '02',
    icon: BarChart3,
    title: 'Analyze Performance',
    description:
      'View your statistics: win rate, profit factor, average trade, max drawdown.',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'View Charts',
    description:
      'See your equity curve and performance trends over time. Identify patterns.',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Get Insights',
    description:
      'Receive AI-powered analysis of your trading behavior and actionable recommendations.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Get started in 4 simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="text-center">
                {/* Number Badge */}
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex items-center justify-center mx-auto text-2xl font-bold">
                    {step.number}
                  </div>
                </div>

                {/* Icon */}
                <div className="mb-4">
                  <Icon className="w-8 h-8 text-primary-600 dark:text-primary-400 mx-auto" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {step.description}
                </p>

                {/* Connector (hidden on last item) */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute left-1/2 top-24 w-full h-0.5 bg-gradient-to-r from-primary-600 to-transparent transform -translate-y-1/2 -translate-x-1/2" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
