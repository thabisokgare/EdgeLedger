import { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">EdgeLedger</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Trading journal & analytics</p>
        </div>
        {children}
      </div>
    </div>
  );
}
