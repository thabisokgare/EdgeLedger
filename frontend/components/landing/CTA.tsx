import Link from 'next/link';
import Button from '@/components/common/Button';
import { ROUTES } from '@/lib/constants';

export default function CTA() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-900 dark:to-primary-800">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to take control of your trading?
        </h2>
        <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
          Join traders who use EdgeLedger to track performance, spot patterns, and improve consistently.
        </p>
        <Link href={ROUTES.SIGNUP}>
          <Button size="lg" variant="secondary" className="text-primary-600">
            Start Free Today
          </Button>
        </Link>
      </div>
    </section>
  );
}
