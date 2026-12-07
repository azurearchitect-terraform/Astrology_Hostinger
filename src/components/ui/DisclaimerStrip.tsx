'use client';

export function DisclaimerStrip() {
  return (
    <div style={{
      margin: '32px -24px 0',
      background: 'rgba(5, 6, 12, 0.8)',
      borderRadius: '0 0 16px 16px',
      border: '1px solid rgba(255, 255, 255, 0.04)',
      padding: '12px 24px',
      fontSize: '12px',
      color: '#9aa3bd',
      lineHeight: 1.5,
      textAlign: 'center',
    }}>
      All consultations and products are offered for spiritual guidance.
      They are not a substitute for medical, legal, psychological or financial advice.
      No outcome is guaranteed. 18+ only. © 2026 Tattva Sangam.
    </div>
  );
}