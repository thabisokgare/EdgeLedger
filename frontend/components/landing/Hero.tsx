import Link from 'next/link';
import Button from '@/components/common/Button';
import { ROUTES } from '@/lib/constants';

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-block">
          <span className="px-4 py-2 bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 rounded-full text-sm font-medium">
            Trading Journal & Analytics
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
          Track your trades.
          <br />
          <span className="text-primary-600">Improve your edge.</span>
          <br />
          Trade smarter.
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
          Professional trading journal with AI-powered insights, performance analytics, and TradingView integration. Take control of your trading psychology.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link href={ROUTES.SIGNUP}>
            <Button size="lg" className="w-full md:w-auto">
              Start Tracking Trades
            </Button>
          </Link>
          <Link href="#features">
            <Button variant="secondary" size="lg" className="w-full md:w-auto">
              Learn More
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
