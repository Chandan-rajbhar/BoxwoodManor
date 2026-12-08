import React from 'react';

const TONES = {
  sage: 'bg-surface-container text-on-primary-container',
  primary: 'bg-primary/25 text-primary-dark',
  blush: 'bg-secondary/35 text-on-secondary',
  dark: 'bg-primary-dark text-on-primary-dark',
  surface: 'bg-surface text-ink border border-border',
};

export function Badge({ children, tone = 'sage', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-body text-label-sm font-medium ${TONES[tone] || TONES.sage} ${className}`}
    >
      {children}
    </span>
  );
}
