import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/AppContext';
import { PageShell } from '@/components/layout/PageShell';
import { SessionProviders } from '@/components/providers/SessionProvider';
import { WebMCPProvider } from '@/components/providers/WebMCPProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tattva Sangam | Astrology, Tarot, Vastu, Tantra, Hoodoo, Demonology',
  description:
    'A house of spiritual guidance. Astrology and Tarot readings, Vastu for your space, respectful study of Tantra, Hoodoo and Demonology. Consult, book, find sacred objects.',
  alternates: {
    canonical: 'https://tattvasangam.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': 'https://tattvasangam.com/#organization',
        'name': 'Tattva Sangam',
        'description': 'A house of spiritual guidance offering Astrology, Tarot, Vastu Shastra, Tantra, Hoodoo, and Demonology consultations and sacred objects.',
        'url': 'https://tattvasangam.com',
        'logo': 'https://tattvasangam.com/logo.png',
        'email': 'contact@tattvasangam.com',
        'telephone': '+91-9876543210',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Pune',
          'addressRegion': 'Maharashtra',
          'addressCountry': 'IN'
        },
        'sameAs': [
          'https://facebook.com/tattvasangam',
          'https://instagram.com/tattvasangam',
          'https://twitter.com/tattvasangam'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://tattvasangam.com/#website',
        'url': 'https://tattvasangam.com',
        'name': 'Tattva Sangam',
        'publisher': {
          '@id': 'https://tattvasangam.com/#organization'
        }
      }
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://tattvasangam.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && navigator.modelContext && typeof navigator.modelContext.registerTool === 'function') {
                try {
                  navigator.modelContext.registerTool({
                    name: 'askQuestion',
                    description: 'Submit a spiritual guidance question to Tattva Sangam',
                    inputSchema: {
                      type: 'object',
                      properties: {
                        name: { type: 'string', description: 'Seeker name' },
                        email: { type: 'string', description: 'Seeker email address' },
                        phone: { type: 'string', description: 'Seeker mobile number' },
                        question: { type: 'string', description: 'The spiritual question or inquiry' },
                        section: { type: 'string', description: 'Category of inquiry (astrology, tarot, vastu, tantra, hoodoo, demonology)' }
                      },
                      required: ['name', 'email', 'phone', 'question', 'section']
                    },
                    execute: async (args) => {
                      const apiArgs = {
                        name: args.name,
                        phone: args.phone || '',
                        email: args.email,
                        problem: args.question,
                        section: args.section
                      };
                      const res = await fetch('/api/leads', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(apiArgs)
                      });
                      return await res.json();
                    }
                  });
                } catch (e) {}
              }
            `
          }}
        />
      </head>
      <body className={inter.className + ' bg-ink text-text min-h-screen'}>
        <SessionProviders>
          <AppProvider>
            <WebMCPProvider />
            <PageShell>{children}</PageShell>
          </AppProvider>
        </SessionProviders>
      </body>
    </html>
  );
}
