'use client';

import { useApp } from '@/lib/AppContext';
import { useState } from 'react';
import { Container } from '@/components/layout/Container';

export default function TrackPage() {
  const [num, setNum] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult('Tracking order ' + num + '...');
  };

  return (
    <section id="p-track" className="min-h-screen">
      <Container style={{ marginTop: 40 }}>
        <div className="glass" style={{ padding: 40 }}>
        <span className="eyebrow">Track Order</span>
        <h1>Order Tracking</h1>
        <form onSubmit={handleSubmit}>
          <input
            value={num}
            onChange={(e) => setNum(e.target.value)}
            placeholder="Order number"
            style={{ width: '100%', padding: 13, borderRadius: 14 }}
          />
          <button type="submit" className="btn btn-gold btn-sm" style={{ marginTop: 16 }}>
            Track
          </button>
        </form>
        {result && <p>{result}</p>}
        </div>
      </Container>
    </section>
  );
}
