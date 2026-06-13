import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if trying to access protected dashboard routes
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/trades') || pathname.startsWith('/analytics') || pathname.startsWith('/add-trade') || pathname.startsWith('/settings')) {
    // Get auth token from cookies
    const token = request.cookies.get('edgeLedger_auth_token')?.value;

    // If no token, redirect to login
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Allow public routes (landing page, login, signup, etc.)
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Protected routes
    '/dashboard/:path*',
    '/trades/:path*',
    '/analytics/:path*',
    '/add-trade/:path*',
    '/settings/:path*',
  ],
};
