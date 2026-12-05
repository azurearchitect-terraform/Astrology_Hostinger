'use client';

interface ReadingTypeCardProps {
  id: string;
  title: string;
  description: string;
  onSelect: (id: string) => void;
  selected: boolean;
}

export function ReadingTypeCard({ id, title, description, onSelect, selected }: ReadingTypeCardProps) {
  return (
    <div
      className="glass"
      style={{
        padding: '24px',
        borderRadius: '16px',
        cursor: 'pointer',
        border: selected ? '1px solid var(--gold)' : '1px solid var(--line)',
        background: selected ? 'rgba(217, 183, 92, 0.15)' : undefined,
        transition: 'all 0.3s ease',
      }}
      onClick={() => onSelect(id)}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(217, 183, 92, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '24px' }}>•</span>
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', margin: '0 0 8px', fontWeight: 500 }}>{title}</h3>
          <p style={{ fontSize: '14px', color: '#9aa3bd', lineHeight: 1.5 }}>{description}</p>
        </div>
      </div>
    </div>
  );
}