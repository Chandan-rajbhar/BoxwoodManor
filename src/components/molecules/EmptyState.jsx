import React from 'react';
import { Button } from '../ui/Button';

export function EmptyState({
  icon = 'inbox',
  title,
  description,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondaryAction,
}) {
  return (
    <div className="p-6 rounded-xl bg-surface shadow-card border border-border/50 text-center space-y-3">
      <div className="w-14 h-14 rounded-full bg-surface-container text-primary-dark mx-auto flex items-center justify-center">
        <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
          {icon}
        </span>
      </div>
      <h2 className="font-headline text-headline-md text-primary-dark">{title}</h2>
      {description && (
        <p className="text-body-sm text-muted max-w-[260px] mx-auto">{description}</p>
      )}
      {(actionLabel || secondaryLabel) && (
        <div className="flex justify-center gap-2 pt-1">
          {actionLabel && (
            <Button size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryLabel && (
            <Button size="sm" variant="secondary" onClick={onSecondaryAction}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
