'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useApp } from '@/lib/AppContext';
import { Toast } from '@/components/ui/Toast';

export function PageShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, cartOpen, toggleCart, toast, setCurrentPage } = useApp();
  const [mounted, setMounted] = useState(false);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (pathname === '/') setCurrentPage('home');
    else if (pathname.startsWith('/astrology')) setCurrentPage('astrology');
    else if (pathname.startsWith('/tarot')) setCurrentPage('tarot');
    else if (pathname.startsWith('/vastu')) setCurrentPage('vastu');
    else if (pathname.startsWith('/tantra')) setCurrentPage('tantra');
    else if (pathname.startsWith('/hoodoo')) setCurrentPage('hoodoo');
    else if (pathname.startsWith('/demonology')) setCurrentPage('demonology');
    else if (pathname.startsWith('/shop')) setCurrentPage('shop');
    else if (pathname.startsWith('/track')) setCurrentPage('track');
    else if (pathname.startsWith('/admin')) setCurrentPage('admin');
  }, [pathname]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-ink text-text selection:bg-gold/30">
      <Header cartCount={cartCount} />
      {children}
      <Toast message={toast.message} visible={toast.visible} />
      <Footer />
    </div>
  );
}
