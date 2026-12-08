import React from 'react';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/molecules/EmptyState';

export function NotificationsScreen({
  notifications,
  pushEnabled,
  onTogglePush,
  onMarkAllRead,
  onNavigate,
  onToast,
}) {
  const handleToggle = async () => {
    if (!pushEnabled && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        if (perm === 'denied') {
          onToast('Browser notifications blocked; email updates remain active.');
        } else {
          onToast('Inquiry status alerts enabled!');
        }
      } catch {
        onToast('Inquiry status alerts enabled!');
      }
    }
    onTogglePush(!pushEnabled);
  };

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      {/* Alert Preferences */}
      <div className="rounded-xl bg-surface p-4 shadow-card border border-border/50 flex items-center justify-between gap-3">
        <div>
          <p className="text-label-md font-semibold text-ink">Inquiry Status Alerts</p>
          <p className="text-body-sm text-muted">
            Get push &amp; email updates when Miss Annette replies with your custom quote.
          </p>
        </div>
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={pushEnabled}
          className={`px-3.5 h-9 rounded-full text-label-sm font-semibold transition-colors shrink-0 ${
            pushEnabled
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container text-muted'
          }`}
        >
          {pushEnabled ? 'Enabled' : 'Enable'}
        </button>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-headline text-headline-md text-primary-dark">
          Recent Activity
        </h2>
        {notifications.some((n) => !n.read) && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-label-sm font-semibold text-primary-dark hover:underline"
          >
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon="notifications_none"
          title="All caught up"
          description="Submit an inquiry or schedule a venue tour to track updates here."
          actionLabel="Request a Quote"
          onAction={() => onNavigate('book')}
        />
      ) : (
        <div className="space-y-2.5">
          {notifications.map((n) => (
            <article
              key={n.id}
              className={`rounded-xl p-4 shadow-soft border transition-colors ${
                n.read
                  ? 'bg-surface border-border/40'
                  : 'bg-surface border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-label-md font-semibold text-primary-dark">{n.title}</p>
                {!n.read && <Badge tone="blush">New</Badge>}
              </div>
              <p className="text-body-sm text-ink">{n.body}</p>
              <p className="text-[11px] text-muted mt-1.5">{n.time}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
