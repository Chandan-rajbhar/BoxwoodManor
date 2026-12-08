import React, { useState } from 'react';
import { useSubscribeNewsletterMutation } from '../../hooks/useEstateQueries';
import { Button } from '../ui/Button';

/**
 * Reusable Newsletter signup molecule backed by TanStack Query mutation.
 */
export function NewsletterBox({
  title = 'Seasonal Manor Notes',
  description = 'Receive open-date alerts, kiln firings, seasonal markets, and Southern wedding inspiration.',
  compact = false,
  onToast,
}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const newsletterMutation = useSubscribeNewsletterMutation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      onToast?.('Please enter a valid email address.', 'error');
      return;
    }

    newsletterMutation.mutate(cleaned, {
      onSuccess: () => {
        setSubscribed(true);
        setEmail('');
        onToast?.('Welcome to Boxwood Manor seasonal updates!');
      },
      onError: () => {
        onToast?.('Could not subscribe right now. Please try again.', 'error');
      },
    });
  };

  return (
    <div
      className={`rounded-xl bg-surface-container/70 border border-border ${
        compact ? 'p-4 space-y-2.5' : 'p-5 space-y-3'
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className="material-symbols-outlined text-[20px] text-primary-dark"
          aria-hidden="true"
        >
          mail
        </span>
        <h2
          className={`font-headline text-primary-dark ${
            compact ? 'text-headline-sm' : 'text-headline-md'
          }`}
        >
          {title}
        </h2>
      </div>
      <p className="text-body-sm text-muted">{description}</p>

      {subscribed ? (
        <div
          role="status"
          className="p-3 rounded-lg bg-surface text-primary-dark flex items-center gap-2 text-body-sm font-medium"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            check_circle
          </span>
          <span>You’re subscribed! We’ll share seasonal updates soon.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Newsletter email address"
            className={`flex-1 min-w-0 px-4 rounded-full bg-surface border border-border text-ink placeholder:text-subtle focus:outline-none focus:border-primary-dark ${
              compact ? 'h-10 text-body-sm' : 'h-11 text-body-md'
            }`}
          />
          <Button
            type="submit"
            size={compact ? 'sm' : 'md'}
            disabled={newsletterMutation.isPending}
          >
            {newsletterMutation.isPending ? 'Saving...' : compact ? 'Subscribe' : 'Join'}
          </Button>
        </form>
      )}
    </div>
  );
}
