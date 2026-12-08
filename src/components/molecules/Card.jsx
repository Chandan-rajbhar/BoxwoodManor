import React from 'react';

/**
 * Compound Card component ensuring consistent radius, elevation, and spacing.
 */
export function Card({ children, className = '', padding = false }) {
  return (
    <div
      className={`rounded-xl bg-surface shadow-card border border-border/50 overflow-hidden ${
        padding ? 'p-4' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

Card.Media = function CardMedia({ children, className = '' }) {
  return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
};

Card.Body = function CardBody({ children, className = '' }) {
  return <div className={`p-4 space-y-2.5 ${className}`}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-4 py-3 border-t border-border/60 flex items-center justify-between ${className}`}>
      {children}
    </div>
  );
};
