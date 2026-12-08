import React from 'react';

export function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`skeleton-shimmer rounded-md ${className}`} />;
}

export function CardSkeleton() {
  return (
    <div className="w-full bg-surface rounded-xl p-gutter-sm shadow-card">
      <Skeleton className="w-full h-44 rounded-lg mb-3" />
      <div className="px-2 pb-2 space-y-2">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-3.5 w-1/2" />
      </div>
    </div>
  );
}

export function ScreenSkeleton() {
  return (
    <div className="px-page-margin pt-4 pb-6 space-y-4" aria-busy="true" aria-label="Loading screen">
      <Skeleton className="w-full h-44 rounded-xl" />
      <div className="grid grid-cols-2 gap-3">
        <CardSkeleton />
        <CardSkeleton />
      </div>
      <Skeleton className="w-full h-24 rounded-xl" />
    </div>
  );
}
