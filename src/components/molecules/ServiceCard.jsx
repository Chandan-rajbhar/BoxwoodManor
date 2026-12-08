import React from 'react';
import { SafeImage } from '../ui/SafeImage';
import { Button } from '../ui/Button';

/**
 * Shared 2-column Service Card molecule used in HomeScreen ('compact')
 * and ServicesScreen ('detailed') to eliminate duplicated card markup.
 */
export const ServiceCard = React.memo(function ServiceCard({
  service,
  isFavorite,
  onSelect,
  onToggleFavorite,
  onRequestQuote,
  variant = 'compact',
}) {
  return (
    <article className="w-full bg-surface rounded-xl p-2 shadow-card border border-border/40 flex flex-col justify-between transition-transform duration-state-change">
      <div>
        <div className="relative rounded-lg overflow-hidden mb-2 bg-surface-container/35">
          <button
            type="button"
            onClick={() => onSelect(service.id)}
            className="block w-full text-left"
          >
            <SafeImage
              src={service.image}
              alt={service.title}
              fit="contain"
              className="w-full aspect-[3/4] bg-surface-container/35"
            />
          </button>
          <button
            type="button"
            onClick={() => onToggleFavorite('services', service.id, service.title)}
            aria-label={
              isFavorite ? `Remove ${service.title} from favorites` : `Save ${service.title}`
            }
            aria-pressed={isFavorite}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-surface/95 flex items-center justify-center shadow-soft"
          >
            <span
              className={`material-symbols-outlined text-[16px] ${
                isFavorite ? 'text-rose' : 'text-muted'
              }`}
              style={isFavorite ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              favorite
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelect(service.id)}
          className="px-1 pb-1 text-left space-y-0.5 block w-full"
        >
          <h3 className="font-headline text-label-md font-semibold text-ink leading-snug line-clamp-1 hover:text-primary-dark">
            {service.title}
          </h3>
          {variant === 'detailed' && (
            <p className="text-[11px] text-muted line-clamp-1">{service.capacity}</p>
          )}
          <p className="pt-0.5">
            <span className="font-body text-label-sm font-semibold text-gold tabular-nums">
              {service.startingPrice}
            </span>
            <span className="text-[10px] text-muted">{service.priceUnit}</span>
          </p>
        </button>
      </div>

      {variant === 'detailed' && (
        <div className="px-1 pt-2.5 pb-0.5 flex items-center gap-1.5">
          <Button
            size="sm"
            variant="secondary"
            className="flex-1 !h-8 !px-2 !text-[11px]"
            onClick={() => onSelect(service.id)}
          >
            Details
          </Button>
          <Button
            size="sm"
            className="flex-1 !h-8 !px-2 !text-[11px]"
            onClick={() => onRequestQuote?.(service.title)}
          >
            Quote
          </Button>
        </div>
      )}
    </article>
  );
});
