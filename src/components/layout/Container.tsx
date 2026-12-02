'use client';

export function Container({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={className}
      style={{
        maxWidth: 1320,
        margin: '0 auto',
        padding: '0 24px',
        width: '100%',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
