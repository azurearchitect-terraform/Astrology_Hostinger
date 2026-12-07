import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Add Link headers for agent readiness
  if (request.nextUrl.pathname === '/') {
    response.headers.set('Link', '</llms.txt>; rel="alternate title"');
    response.headers.set('Link', '</sitemap.xml>; rel=sitemap');
    response.headers.set('Link', '</robots.txt>; rel=robots');
  }

  return response;
}

export const config = {
  matcher: ['/', '/((?!api|_next|.*\\..*$).*)'],
};