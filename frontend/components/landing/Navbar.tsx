import Link from 'next/link';
import Button from '@/components/common/Button';
import { ROUTES } from '@/lib/constants';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 dark:bg-slate-900 dark:border-slate-800">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={ROUTES.HOME}>
            <h1 className="text-2xl font-bold text-primary-600">EdgeLedger</h1>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#pricing" className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition">
              Pricing
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <Link href={ROUTES.LOGIN}>
              <Button variant="ghost" size="md">
                Login
              </Button>
            </Link>
            <Link href={ROUTES.SIGNUP}>
              <Button size="md">Get Started</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
