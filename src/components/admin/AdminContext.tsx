'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type AdminTab =
  | 'dashboard'
  | 'products'
  | 'promos'
  | 'campaigns'
  | 'orders'
  | 'bookings'
  | 'leads'
  | 'content'
  | 'tantra-inquiries'
  | 'vastu-inquiries'
  | 'hoodoo-inquiries'
  | 'demonology-inquiries';

interface AdminContextType {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  return (
    <AdminContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}
