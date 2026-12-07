import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const accept = request.headers.get('accept') || '';
  if (accept.includes('text/markdown') || accept.includes('markdown')) {
    const pathname = request.nextUrl.pathname;
    let markdownContent = `# Tattva Sangam - Spiritual Guidance\n\nSite: https://tattvasangam.com\nPath: ${pathname}\n\n`;

    if (pathname === '/' || pathname === '') {
      markdownContent += `## Tattva Sangam - A house of spiritual guidance\n\nSix paths of spiritual guidance - Astrology, Tarot, Vastu Shastra, Tantra, Hoodoo, and Demonology - offered with honesty by a practitioner who treats guidance as a service, not a transaction.\n\n### Key Links\n- [Astrology](https://tattvasangam.com/astrology)\n- [Tarot](https://tattvasangam.com/tarot)\n- [Vastu](https://tattvasangam.com/vastu)\n- [Tantra](https://tattvasangam.com/tantra)\n- [Hoodoo](https://tattvasangam.com/hoodoo)\n- [Demonology](https://tattvasangam.com/demonology)\n- [Shop](https://tattvasangam.com/shop)\n- [About](https://tattvasangam.com/about)\n- [Contact](https://tattvasangam.com/contact)\n- [Terms](https://tattvasangam.com/terms)\n\n### Contact\n- Email: contact@tattvasangam.com\n- Phone: +91 98765 43210\n`;
    } else {
      markdownContent += `## Page: ${pathname}\n\nPlease visit https://tattvasangam.com${pathname} for details.\n`;
    }

    return new NextResponse(markdownContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Link': '</llms.txt>; rel="alternate title", </sitemap.xml>; rel=sitemap, </robots.txt>; rel=robots'
      },
    });
  }

  const response = NextResponse.next();
  if (request.nextUrl.pathname === '/') {
    response.headers.set('Link', '</llms.txt>; rel="alternate title"');
    response.headers.set('Link', '</sitemap.xml>; rel=sitemap');
    response.headers.set('Link', '</robots.txt>; rel=robots');
  }
  return response;
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*$).*)'],
};
