'use client';

import { useEffect, useState } from 'react';
import type { VastuInquiry } from '@/lib/types';

export function VastuInquiriesTable() {
  const [inquiries, setInquiries] = useState<VastuInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<number | null>(null);
  const [editStatus, setEditStatus] = useState<'new' | 'contacted' | 'closed'>('new');

  useEffect(() => {
    loadInquiries();
  }, []);

  async function loadInquiries() {
    try {
      const res = await fetch('/api/vastu-inquiries');
      const data = await res.json();
      setInquiries(Array.isArray(data) ? data : []);
    } catch {
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(index: number, status: 'new' | 'contacted' | 'closed') {
    const inquiry = inquiries[index];
    if (!inquiry) return;

    try {
      const res = await fetch('/api/vastu-inquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ index, status }),
      });
      if (res.ok) {
        const updated = await res.json();
        setInquiries(prev => {
          const next = [...prev];
          next[index] = updated;
          return next;
        });
      }
    } catch {
      alert('Failed to update status');
    }
  }

  function exportCSV() {
    if (inquiries.length === 0) return;
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Service', 'Property Type', 'Message', 'Floor Plan', 'Consent', 'Status', 'Created At'];
    const rows = inquiries.map(i => [
      i.id,
      i.name,
      i.email,
      i.phone || '',
      i.service,
      i.propertyType,
      `"${i.message.replace(/"/g, '""')}"`,
      i.floorPlanName || '',
      i.consent ? 'Yes' : 'No',
      i.status,
      new Date(i.createdAt).toLocaleString(),
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `vastu-inquiries-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  if (loading) {
    return (
      <div className="glass" style={{ padding: 20, textAlign: 'center', color: '#9aa3bd' }}>
        Loading inquiries...
      </div>
    );
  }

  return (
    <div className="glass" style={{ padding: 20, overflowX: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <h2 style={{ fontSize: 20, margin: 0 }}>Vastu Inquiries ({inquiries.length})</h2>
        <button className="btn btn-line btn-sm" onClick={exportCSV} disabled={inquiries.length === 0}>
          Export CSV
        </button>
      </div>

      {inquiries.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#9aa3bd' }}>
          No Vastu inquiries yet.
        </div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', color: '#9aa3bd', textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <th style={{ padding: 10 }}>ID</th>
              <th style={{ padding: 10 }}>Name</th>
              <th style={{ padding: 10 }}>Email</th>
              <th style={{ padding: 10 }}>Phone</th>
              <th style={{ padding: 10 }}>Service</th>
              <th style={{ padding: 10 }}>Property Type</th>
              <th style={{ padding: 10 }}>Message</th>
              <th style={{ padding: 10 }}>Floor Plan</th>
              <th style={{ padding: 10 }}>Consent</th>
              <th style={{ padding: 10 }}>Status</th>
              <th style={{ padding: 10 }}>Created</th>
              <th style={{ padding: 10 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.map((inq, i) => (
              <tr key={inq.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: 10, fontFamily: 'monospace', color: '#c4cbd5' }}>{inq.id}</td>
                <td style={{ padding: 10, fontWeight: 500 }}>{inq.name}</td>
                <td style={{ padding: 10, fontSize: 12, color: '#9aa3bd' }}>{inq.email}</td>
                <td style={{ padding: 10, fontSize: 12, color: '#9aa3bd' }}>{inq.phone || '—'}</td>
                <td style={{ padding: 10, fontSize: 12, color: '#c4cbd5' }}>
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: 999,
                    fontSize: 11,
                    background: 'rgba(143, 214, 166, 0.15)',
                    color: '#8fd6a6',
                  }}>
                    {inq.service}
                  </span>
                </td>
                <td style={{ padding: 10, fontSize: 12, color: '#c4cbd5' }}>
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: 999,
                    fontSize: 11,
                    background: 'rgba(143, 214, 166, 0.15)',
                    color: '#8fd6a6',
                  }}>
                    {inq.propertyType}
                  </span>
                </td>
                <td style={{ padding: 10, maxWidth: 200 }}>
                  <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#9aa3bd', fontSize: 12 }}>
                    {inq.message}
                  </div>
                </td>
                <td style={{ padding: 10, textAlign: 'center' }}>
                  {inq.floorPlanName ? (
                    <a href={inq.floorPlanUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#8fd6a6', fontSize: 12, textDecoration: 'underline' }}>
                      View
                    </a>
                  ) : (
                    <span style={{ color: '#666', fontSize: 12 }}>—</span>
                  )}
                </td>
                <td style={{ padding: 10, textAlign: 'center' }}>
                  <span style={{
                    color: inq.consent ? '#7fe0b0' : '#ff8fa3',
                    fontSize: 12,
                    fontWeight: 500,
                  }}>
                    {inq.consent ? '✓ Yes' : '✗ No'}
                  </span>
                </td>
                <td style={{ padding: 10 }}>
                  {editing === i ? (
                    <select
                      value={editStatus}
                      onChange={e => setEditStatus(e.target.value as 'new' | 'contacted' | 'closed')}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 8,
                        border: '1px solid rgba(255,255,255,0.08)',
                        background: 'rgba(5,6,12,0.55)',
                        color: '#fff',
                        fontSize: 12,
                      }}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                  ) : (
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: 999,
                      fontSize: 11,
                      background: inq.status === 'new' ? 'rgba(143, 214, 166, 0.15)' : inq.status === 'contacted' ? 'rgba(139, 139, 206, 0.15)' : 'rgba(127, 224, 176, 0.15)',
                      color: inq.status === 'new' ? '#8fd6a6' : inq.status === 'contacted' ? '#c4a7dc' : '#7fe0b0',
                    }}>
                      {inq.status.charAt(0).toUpperCase() + inq.status.slice(1)}
                    </span>
                  )}
                </td>
                <td style={{ padding: 10, fontSize: 12, color: '#9aa3bd' }}>
                  {new Date(inq.createdAt).toLocaleString()}
                </td>
                <td style={{ padding: 10, display: 'flex', gap: 6 }}>
                  {editing === i ? (
                    <>
                      <button
                        className="btn btn-gold btn-sm"
                        onClick={() => updateStatus(i, editStatus)}
                        style={{ padding: '6px 10px', fontSize: 11 }}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-line btn-sm"
                        onClick={() => setEditing(null)}
                        style={{ padding: '6px 10px', fontSize: 11, color: '#ff8fa3' }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn btn-line btn-sm"
                      onClick={() => { setEditing(i); setEditStatus(inq.status); }}
                      style={{ padding: '6px 10px', fontSize: 11 }}
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}