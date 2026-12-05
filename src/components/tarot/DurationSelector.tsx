'use client';

import { useState, useEffect } from 'react';

interface DurationSelectorProps {
  selectedDuration: number | null;
  onSelect: (duration: number) => void;
  getPrice?: (duration: number) => string;
}

export function DurationSelector({ selectedDuration, onSelect, getPrice }: DurationSelectorProps) {
  const DURATIONS = [
    { duration: 15, description: 'Best for one focused question', popular: true },
    { duration: 30, description: 'Best for deeper guidance on one or two areas', popular: true },
    { duration: 60, description: 'Best for an in-depth or multi-area reading', popular: false },
  ];

  const [duration, setDuration] = useState<number | null>(selectedDuration);

  // Initialize with existing selection
  useEffect(() => {
    if (selectedDuration && duration !== selectedDuration) {
      setDuration(selectedDuration);
    }
  }, [selectedDuration]);

  const handleSelect = (dur: number) => {
    setDuration(dur);
    onSelect(dur);
  };

  return (
    <section className="sec" id="duration-selector">
      <div className="wrap">
        <div className="sec-h center">
          <span className="eyebrow">Consultation Duration</span>
          <h2>Select Session Duration</h2>
          <p>Choose the time that best fits your needs and question.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {DURATIONS.map((d) => (
            <div
              key={d.duration}
              className={`glass ${d.popular ? 'popular' : ''}`}
              style={{
                padding: '20px',
                borderRadius: '16px',
                cursor: 'pointer',
                border: duration === d.duration ? '1px solid var(--gold)' : '1px solid var(--line)',
                background: duration === d.duration
                  ? 'rgba(217, 183, 92, 0.15)'
                  : 'rgba(5, 6, 12, 0.45)',
                transition: 'all 0.2s ease',
              }}
              onClick={() => handleSelect(d.duration)}
            >
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', margin: '0 0 8px', color: 'var(--text)' }}>
                {d.duration} min
              </div>
              <div style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '4px' }}>
                {d.description}
              </div>
              {getPrice && (
                <div style={{ fontSize: '14px', color: 'var(--gold)', fontWeight: 600 }}>
                  {getPrice(d.duration)}
                </div>
              )}
              {d.popular && (
                <span style={{ fontSize: '11px', color: '#ff8fa3', marginLeft: '8px' }}>Most Popular</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}