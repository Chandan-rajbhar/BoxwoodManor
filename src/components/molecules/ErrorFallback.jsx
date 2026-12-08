import React from 'react';
import { Button } from '../ui/Button';

export function ErrorFallback({
  title = 'Something went wrong',
  message = 'We could not load this information right now. Please try again.',
  onRetry,
  onHome,
}) {
  return (
    <div
      role="alert"
      className="p-5 rounded-xl bg-surface shadow-card border border-rose/30 text-center space-y-3"
    >
      <div className="w-12 h-12 rounded-full bg-rose/15 text-rose mx-auto flex items-center justify-center">
        <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
          error_outline
        </span>
      </div>
      <h2 className="font-headline text-headline-sm text-ink">{title}</h2>
      <p className="text-body-sm text-muted">{message}</p>
      {(onRetry || onHome) && (
        <div className="flex justify-center gap-2 pt-1">
          {onRetry && (
            <Button size="sm" onClick={onRetry}>
              Retry
            </Button>
          )}
          {onHome && (
            <Button size="sm" variant="secondary" onClick={onHome}>
              Return Home
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
