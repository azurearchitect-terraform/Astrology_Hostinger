'use client';

import { ReactNode } from 'react';
import { useApp } from '@/lib/AppContext';
import { Container } from '@/components/layout/Container';
import { useAdmin, AdminTab } from './AdminContext';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';

const tabs: Array<{ id: AdminTab; label: string }> = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'products', label: 'Products' },
  { id: 'promos', label: 'Promo codes' },
  { id: 'campaigns', label: 'Campaigns' },
  { id: 'orders', label: 'Orders' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'leads', label: 'Leads' },
  { id: 'content', label: 'Content' },
  { id: 'tantra-inquiries', label: 'Tantra Inquiries' },
  { id: 'vastu-inquiries', label: 'Vastu Inquiries' },
  { id: 'hoodoo-inquiries', label: 'Hoodoo Inquiries' },
  { id: 'demonology-inquiries', label: 'Demonology Inquiries' },
];

export function AdminLayout({ children }: { children: ReactNode }) {
  const { toast } = useApp();
  const { activeTab, setActiveTab } = useAdmin();
  const { data: session } = useSession();

  return (
    <section id="p-admin" className="relative z-10 min-h-[100vh]">
        <div className="glass" style={{
          padding: '18px 24px',
          margin: '30px 0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}>
          <div>
            <span className="eyebrow">Admin panel</span>
            <h2 style={{ fontSize: 30, marginTop: 6 }}>
              Welcome back, {session?.user?.name || 'Admin'}
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="tag">{session?.user?.role || 'admin'}</span>
            <button
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="btn btn-line btn-sm"
              style={{ padding: '8px 16px' }}
            >
              Logout
            </button>
          </div>
        </div>

        <div className="adm">
          <div className="glass adm-nav">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={activeTab === tab.id ? 'on' : ''}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="glass ap on">
            <Container>{children}</Container>
          </div>
        </div>
      </section>
  );
}