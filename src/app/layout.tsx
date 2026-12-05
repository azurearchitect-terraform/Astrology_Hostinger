import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/AppContext';
import { PageShell } from '@/components/layout/PageShell';
import { SessionProviders } from '@/components/providers/SessionProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tattva Sangam | Astrology, Tarot, Vastu, Tantra, Hoodoo, Demonology',
  description:
    'A house of spiritual guidance. Astrology and Tarot readings, Vastu for your space, respectful study of Tantra, Hoodoo and Demonology. Consult, book, find sacred objects.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head />
      <body className={inter.className + ' bg-ink text-text min-h-screen'}>
        <SessionProviders>
          <AppProvider>
            <PageShell>{children}</PageShell>
          </AppProvider>
        </SessionProviders>
      </body>
    </html>
  );
}