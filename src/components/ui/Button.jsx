import React from 'react';

const VARIANTS = {
  primary:
    'bg-primary text-on-primary shadow-cta hover:bg-primary-dark hover:text-on-primary-dark',
  dark:
    'bg-primary-dark text-on-primary-dark shadow-cta hover:opacity-95',
  secondary:
    'bg-surface-container text-on-primary-container hover:bg-border',
  outline:
    'bg-surface text-primary-dark border border-border hover:bg-surface-container',
  ghost:
    'bg-transparent text-primary-dark hover:bg-surface-container/60',
};

const SIZES = {
  lg: 'h-[52px] px-gutter-xl text-label-lg',
  md: 'h-11 px-5 text-label-md',
  sm: 'h-9 px-4 text-label-sm',
};

/**
 * Pill CTA button matching Stitch Boxwood Manor Living design system.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'lg',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-body font-semibold transition-all duration-state-change ease-state-change active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.lg} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
