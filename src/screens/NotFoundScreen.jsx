import React from 'react';
import { EmptyState } from '../components/molecules/EmptyState';

export function NotFoundScreen({ onHome, onServices }) {
  return (
    <div className="px-page-margin pt-8 pb-6">
      <EmptyState
        icon="explore_off"
        title="Page Not Found"
        description="That Boxwood Manor screen could not be found. Let’s bring you back to the estate."
        actionLabel="Return Home"
        onAction={onHome}
        secondaryLabel="Browse Services"
        onSecondaryAction={onServices}
      />
    </div>
  );
}
