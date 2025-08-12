// Simple authentication middleware
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  // Get session from cookie
  const sessionCookie = req.cookies.get('vocab_session');

  // Protected routes (everything except /auth and /demo)
  const isProtectedRoute = !req.nextUrl.pathname.startsWith('/auth') &&
                          !req.nextUrl.pathname.startsWith('/demo') &&
                          !req.nextUrl.pathname.startsWith('/_next') &&
                          !req.nextUrl.pathname.startsWith('/api');

  if (isProtectedRoute) {
    // Check if user has valid session
    if (!sessionCookie) {
      return NextResponse.redirect(new URL('/auth', req.url));
    }

    try {
      const session = JSON.parse(decodeURIComponent(sessionCookie.value));

      // Check if session expired
      if (new Date(session.expires_at) < new Date()) {
        const response = NextResponse.redirect(new URL('/auth', req.url));
        response.cookies.delete('vocab_session');
        return response;
      }
    } catch {
      // Invalid session cookie
      const response = NextResponse.redirect(new URL('/auth', req.url));
      response.cookies.delete('vocab_session');
      return response;
    }
  }

  // If user is logged in and trying to access /auth, redirect to home
  if (req.nextUrl.pathname.startsWith('/auth') && sessionCookie) {
    try {
      const session = JSON.parse(decodeURIComponent(sessionCookie.value));

      // Check if session is still valid
      if (new Date(session.expires_at) >= new Date()) {
        return NextResponse.redirect(new URL('/', req.url));
      }
    } catch {
      // Invalid session, let them access auth page
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
