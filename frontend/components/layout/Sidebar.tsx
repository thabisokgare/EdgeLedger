'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  TrendingUp,
  Plus,
  BarChart3,
  Settings,
  Tag,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/cn';

const navItems = [
  { href: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { href: ROUTES.TRADES, label: 'Trades', icon: TrendingUp },
  { href: ROUTES.ADD_TRADE, label: 'Add Trade', icon: Plus },
  { href: ROUTES.ANALYTICS, label: 'Analytics', icon: BarChart3 },
  { href: ROUTES.SETTINGS, label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
  };

  const NavLink = ({ href, label, icon: Icon }: any) => {
    const isActive = pathname === href;
    return (
      <Link href={href}>
        <div
          className={cn(
            'flex items-center gap-3 px-4 py-3 rounded-md transition-colors duration-200',
            isActive
              ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900'
          )}
        >
          <Icon className="w-5 h-5" />
          <span className="font-medium text-sm">{label}</span>
        </div>
      </Link>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 dark:bg-slate-900 dark:border-slate-800 h-screen sticky top-0">
        {/* Logo */}
        <div className="px-6 py-6 border-b border-slate-200 dark:border-slate-800">
          <h1 className="text-2xl font-bold text-primary-600">EdgeLedger</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-6 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900 rounded-md transition-colors duration-200"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="fixed bottom-4 right-4 z-40 p-3 bg-primary-600 text-white rounded-full shadow-lg"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {isMobileOpen && (
          <div className="fixed inset-0 z-30 bg-black/50" onClick={() => setIsMobileOpen(false)} />
        )}

        <div
          className={cn(
            'fixed left-0 top-0 z-40 h-screen w-64 bg-white dark:bg-slate-900 transform transition-transform duration-300 overflow-y-auto',
            isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          {/* Logo */}
          <div className="px-6 py-6 border-b border-slate-200 dark:border-slate-800">
            <h1 className="text-2xl font-bold text-primary-600">EdgeLedger</h1>
          </div>

          {/* Navigation */}
          <nav className="px-3 py-6 space-y-2">
            {navItems.map((item) => (
              <div key={item.href} onClick={() => setIsMobileOpen(false)}>
                <NavLink {...item} />
              </div>
            ))}
          </nav>

          {/* Logout */}
          <div className="px-3 py-6 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900 rounded-md transition-colors duration-200"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
