import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Allow login page without auth
    if (path === '/admin/login') {
      return NextResponse.next();
    }

    // Check if user has admin role
    if (!token || (token.role !== 'admin' && token.role !== 'superadmin')) {
      const url = new URL('/admin/login', req.url);
      url.searchParams.set('callbackUrl', path);
      return NextResponse.redirect(url);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname;

        // Allow login page without auth
        if (path === '/admin/login') {
          return true;
        }

        // Require valid token with admin role for all other admin routes
        return !!token && (token.role === 'admin' || token.role === 'superadmin');
      },
    },
  }
);

export const config = {
  matcher: [
    '/admin/:path*',
  ],
};