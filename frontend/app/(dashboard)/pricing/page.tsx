'use client';

import Link from 'next/link';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import { Check } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      features: [
        'Up to 50 trades per month',
        'Basic trade journal',
        'Monthly performance summary',
        'Email support',
        'Community access',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/month',
      description: 'For serious traders',
      features: [
        'Unlimited trades',
        'Advanced analytics & charts',
        'TradingView integration',
        'AI-powered insights',
        'Risk management tools',
        'Priority support',
        'Custom reports',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Simple, Transparent Pricing</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Choose the plan that works for you</p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-lg border transition-transform ${
              plan.highlighted
                ? 'border-primary-600 scale-105 shadow-lg'
                : 'border-slate-200 dark:border-slate-800'
            } bg-white dark:bg-slate-900 p-8`}
          >
            {plan.highlighted && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge variant="success">Most Popular</Badge>
              </div>
            )}

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">{plan.description}</p>

            <div className="mt-6 mb-8">
              <span className="text-5xl font-bold text-slate-900 dark:text-white">{plan.price}</span>
              {plan.period && <span className="text-slate-600 dark:text-slate-400">{plan.period}</span>}
            </div>

            <Button className="w-full mb-8" variant={plan.highlighted ? 'primary' : 'secondary'}>
              {plan.cta}
            </Button>

            <div className="space-y-3">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success-600 flex-shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-12 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Can I change plans anytime?',
              a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
            },
            {
              q: 'Is there a free trial for Pro?',
              a: 'Yes, we offer a 14-day free trial for the Pro plan. No credit card required.',
            },
            {
              q: 'What payment methods do you accept?',
              a: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.',
            },
            {
              q: 'Is my data secure?',
              a: 'Yes, all your trading data is encrypted and stored securely. We comply with GDPR and SOC 2.',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white">{item.q}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
