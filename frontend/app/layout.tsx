import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/providers/Providers';

export const metadata: Metadata = {
  title: 'EdgeLedger - Trading Journal & Analytics',
  description: 'Track your trades, improve your edge, trade smarter. Professional trading journal with AI insights.',
  keywords: 'trading, journal, analytics, performance, trading psychology',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-white dark:bg-slate-950">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
