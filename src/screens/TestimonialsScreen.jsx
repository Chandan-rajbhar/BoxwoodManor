import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export function TestimonialsScreen({ onNavigate }) {
  return (
    <div className="px-page-margin pt-3 pb-6 space-y-4">
      <div className="rounded-xl bg-surface p-5 shadow-card border border-border/50 flex items-center justify-between gap-3">
        <div>
          <p className="text-label-sm uppercase tracking-wider text-gold font-semibold">
            Guest Love
          </p>
          <h2 className="font-headline text-headline-lg text-primary-dark">
            4.9 Average Rating
          </h2>
          <p className="text-body-sm text-muted">
            From couples, families, and community hosts across Upstate SC.
          </p>
        </div>
        <div className="w-14 h-14 rounded-full bg-surface-container flex flex-col items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-[22px] text-gold"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            star
          </span>
          <span className="text-label-sm font-bold text-ink">4.9/5</span>
        </div>
      </div>

      <div className="space-y-3">
        {TESTIMONIALS.map((review) => (
          <article
            key={review.id}
            className="rounded-xl bg-surface p-4 shadow-card border border-border/40 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined text-[17px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <Badge tone="sage">{review.eventType}</Badge>
            </div>
            <p className="text-body-md text-ink italic leading-relaxed">
              “{review.quote}”
            </p>
            <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2 text-body-sm">
              <div className="flex items-center gap-2 min-w-0">
                {review.avatar && (
                  <img
                    src={review.avatar}
                    alt={review.name}
                    loading="lazy"
                    className="w-7 h-7 rounded-full object-cover shrink-0"
                  />
                )}
                <span className="font-semibold text-primary-dark truncate">{review.name}</span>
              </div>
              <span className="text-muted shrink-0">{review.date}</span>
            </div>
          </article>
        ))}
      </div>

      <Button className="w-full" onClick={() => onNavigate('book')}>
        Start Your Boxwood Manor Story
      </Button>
    </div>
  );
}
