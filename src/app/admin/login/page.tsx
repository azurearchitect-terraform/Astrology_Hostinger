'use client';

import { useState } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';

export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  if (status === 'authenticated') {
    router.push('/admin');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
      } else if (result?.ok) {
        router.push('/admin');
        router.refresh();
      }
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="p-admin-login" className="min-h-screen" style={{ background: 'var(--ink)' }}>
      <Container>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          padding: 20,
        }}>
          <div className="glass" style={{
            width: '100%',
            maxWidth: 420,
            padding: 48,
          }}>
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <span className="eyebrow" style={{ color: 'var(--gold)' }}>Admin Panel</span>
              <h1 style={{ fontSize: 28, marginTop: 8, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}>
                Sign in
              </h1>
              <p style={{ color: 'var(--muted)', marginTop: 8 }}>
                Enter your credentials to access the admin panel
              </p>
            </div>

            {error && (
              <div style={{
                marginBottom: 20,
                padding: 12,
                borderRadius: 8,
                background: 'rgba(255,143,163,0.15)',
                color: '#ff8fa3',
                border: '1px solid rgba(255,143,163,0.3)',
                fontSize: 14,
                textAlign: 'center',
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label htmlFor="email" style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: 12,
                    border: '1px solid var(--line2)',
                    background: 'rgba(5,6,12,0.55)',
                    color: '#fff',
                    fontSize: 16,
                    outline: 'none',
                  }}
                  placeholder="admin@tattvasangam.com"
                />
              </div>

              <div>
                <label htmlFor="password" style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: 12,
                    border: '1px solid var(--line2)',
                    background: 'rgba(5,6,12,0.55)',
                    color: '#fff',
                    fontSize: 16,
                    outline: 'none',
                  }}
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '16px',
                  fontSize: 16,
                  marginTop: 8,
                }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--line2)', textAlign: 'center' }}>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 12 }}>
                Default credentials:
              </p>
              <div style={{ fontSize: 12, color: 'var(--gold)', fontFamily: 'monospace', background: 'rgba(217,183,92,0.1)', padding: '8px 12px', borderRadius: 8, display: 'inline-block' }}>
                admin@tattvasangam.com / admin123
              </div>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 12 }}>
                Change password immediately after first login
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}