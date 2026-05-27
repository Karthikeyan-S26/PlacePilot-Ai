import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PROTECTED_PREFIXES = ['/dashboard', '/onboarding', '/assessment'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Check if the requested route is protected
  const isProtected = PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  if (isProtected) {
    // 2. Fetch the token from HTTP-only or client cookies
    const token = request.cookies.get('placepilot_token')?.value;

    // 3. If no token exists, redirect to login page
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

// Ensure the middleware matches only relevant app routes (ignoring static, assets, etc.)
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/onboarding',
    '/assessment/:path*',
  ],
};
