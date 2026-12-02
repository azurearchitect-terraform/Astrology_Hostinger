'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Menu, X, Moon, Sun } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '/', key: 'home' },
  { label: 'Astrology', href: '/astrology', key: 'astrology' },
  { label: 'Tarot', href: '/tarot', key: 'tarot' },
  { label: 'Vastu', href: '/vastu', key: 'vastu' },
  { label: 'Tantra', href: '/tantra', key: 'tantra' },
  { label: 'Hoodoo', href: '/hoodoo', key: 'hoodoo' },
  { label: 'Demonology', href: '/demonology', key: 'demonology' },
  { label: 'Sacred Objects', href: '/shop', key: 'shop' },
];

export function Header({ cartCount }: { cartCount: number }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav">
        <Link
          href="/"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
          </svg>
          Tattva Sangam
        </Link>

        <nav className="menu" id="menu">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`menu-link ${pathname === item.href ? 'on' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="navr">
          <button
            className="icon-btn"
            onClick={() => {
              // Cart toggle handled by parent
            }}
            aria-label="Basket"
          >
            <ShoppingCart width="19" height="19" />
            <span className={`cart-count ${cartCount > 0 ? 'show' : ''}`}>{cartCount}</span>
          </button>
          <Link href="/astrology?book=astro" className="btn btn-gold btn-sm">
            Book a reading
          </Link>
          <button
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X width="20" height="20" /> : <Menu width="20" height="20" />}
          </button>
        </div>
      </div>

      <div className={`pathbar ${mobileMenuOpen ? 'open' : ''}`} id="pathbar">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`path-link ${pathname === item.href ? 'on' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
