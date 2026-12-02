'use client';

import { useEffect } from 'react';

export function Toast({ message, visible }: { message: string; visible: boolean }) {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      // Parent will hide after timeout
    }, 3200);
    return () => clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="toast glass show" role="status" aria-live="polite">
      {message}
    </div>
  );
}
