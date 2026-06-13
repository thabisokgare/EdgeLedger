import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import { Check } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    features: [
      'Unlimited trade journal',
      'Basic performance metrics',
      'Manual trade entry',
      '3 months data history',
    ],
    cta: 'Get Started',
    href: ROUTES.SIGNUP,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For serious traders',
    features: [
      'Everything in Free',
      'AI trade insights',
      'Advanced analytics & charts',
      'TradingView integration',
      'Unlimited data history',
      'CSV export',
      'Priority support',
    ],
    cta: 'Start Pro Trial',
    href: ROUTES.SIGNUP,
    badge: 'Popular',
    popular: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Choose the plan that fits your trading style
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-lg border p-8 transition-all duration-300 ${
                plan.popular
                  ? 'border-primary-600 bg-white dark:bg-slate-900 shadow-xl scale-105'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50'
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="mb-4">
                  <Badge variant="info">{plan.badge}</Badge>
                </div>
              )}

              {/* Name */}
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {plan.name}
              </h3>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-bold text-slate-900 dark:text-white">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-slate-600 dark:text-slate-400">{plan.period}</span>
                )}
              </div>

              {/* CTA Button */}
              <Link href={plan.href} className="block mb-8">
                <Button variant={plan.popular ? 'primary' : 'secondary'} className="w-full">
                  {plan.cta}
                </Button>
              </Link>

              {/* Features */}
              <div className="space-y-4">
                {plan.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-success-600 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
