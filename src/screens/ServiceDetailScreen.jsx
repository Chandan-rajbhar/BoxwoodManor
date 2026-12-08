import React, { useState } from 'react';
import { SERVICES } from '../data/mockData';
import { SafeImage } from '../components/ui/SafeImage';
import { Button } from '../components/ui/Button';
import { APP_CONFIG } from '../config';

/**
 * Service Detail Screen faithfully matching Stitch venue_detail/code.html:
 * - Full-bleed hero image with floating circular Back, Favorite, Share controls
 * - Overlapping white bottom sheet (rounded-t-sheet, -mt-7)
 * - Title, price, location, guest avatars & rating, highlights, facilities grid,
 *   mini testimonial, Miss Annette host row, and "Request a Quote" pill CTA.
 */
export function ServiceDetailScreen({
  serviceId,
  onBack,
  onBookService,
  favorites,
  onToggleFavorite,
  onOpenContact,
  onToast,
}) {
  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const [photoIdx, setPhotoIdx] = useState(0);
  const isFav = favorites.services.includes(service.id);
  const photos = service.photos?.length ? service.photos : [service.image];

  const handleShare = async () => {
    const shareText = `${service.title} at Boxwood Manor — ${APP_CONFIG.address.full}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${service.title} · Boxwood Manor`,
          text: shareText,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard?.writeText(window.location.href);
        onToast('Venue link copied to clipboard!');
      }
    } catch {
      onToast('Ready to share with your guests!');
    }
  };

  return (
    <div className="min-h-full w-full bg-surface flex flex-col">
      {/* Top Hero Photo Carousel */}
      <section className="relative w-full h-[360px] overflow-hidden bg-surface-container shrink-0">
        <SafeImage
          src={photos[photoIdx]}
          alt={`${service.title} photo ${photoIdx + 1}`}
          eager
          fit="contain"
          className="w-full h-full bg-surface-container/60"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate/35 to-transparent" />

        {/* Floating Top Controls */}
        <header className="absolute top-4 left-0 right-0 px-page-margin flex items-center justify-between z-10">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to services"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/90 text-ink shadow-nav hover:bg-surface transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite('services', service.id, service.title)}
              aria-label={isFav ? `Remove ${service.title} from favorites` : `Favorite ${service.title}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/90 shadow-nav hover:bg-surface transition-colors"
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isFav ? 'text-rose' : 'text-ink'
                }`}
                style={isFav ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                favorite
              </span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share venue"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/90 text-ink shadow-nav hover:bg-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                share
              </span>
            </button>
          </div>
        </header>

        {/* Photo Strip Selector */}
        {photos.length > 1 && (
          <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-1.5 z-10">
            {photos.map((p, idx) => (
              <button
                key={p + idx}
                type="button"
                aria-label={`View photo ${idx + 1}`}
                onClick={() => setPhotoIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === photoIdx ? 'w-6 bg-surface' : 'w-2 bg-surface/55'
                }`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Overlapping White Bottom Sheet (28px top radius) */}
      <div className="-mt-7 relative z-10 flex-1 bg-surface rounded-t-sheet px-page-margin pt-6 pb-6 shadow-sheet flex flex-col justify-between gap-5">
        <div className="space-y-4">
          {/* Title, Price & Location */}
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <h1 className="font-headline text-headline-lg text-primary-dark">
                {service.title}
              </h1>
              <div className="shrink-0">
                <span className="font-body text-label-lg text-gold tabular-nums">
                  {service.startingPrice}
                </span>
                <span className="text-body-sm text-muted">{service.priceUnit}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <p className="text-body-sm text-muted flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary-dark" aria-hidden="true">
                  location_on
                </span>
                <span>{APP_CONFIG.address.full}</span>
              </p>
              <span className="text-label-sm text-primary-dark font-medium">
                {service.capacity}
              </span>
            </div>
          </div>

          {/* Guest Avatar Stack & Rating */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <img
                  src="/assets/images/team-sherry.jpg"
                  alt="Guest"
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-surface"
                />
                <img
                  src="/assets/images/team-ty.jpg"
                  alt="Guest"
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-surface"
                />
                <img
                  src="/assets/images/team-savannah.png"
                  alt="Guest"
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-surface"
                />
              </div>
              <span className="text-body-sm text-muted">{service.guestsHosted}</span>
            </div>
            <div className="flex items-center gap-1">
              <span
                className="material-symbols-outlined text-[16px] text-gold"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                star
              </span>
              <span className="text-label-md text-ink font-semibold tabular-nums">
                {service.rating.toFixed(1)}
              </span>
            </div>
          </div>

          {/* Photo Thumbnails */}
          {photos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {photos.map((p, idx) => (
                <button
                  key={p + idx}
                  type="button"
                  onClick={() => setPhotoIdx(idx)}
                  className={`w-16 h-12 rounded-sm overflow-hidden shrink-0 border-2 transition-all ${
                    idx === photoIdx ? 'border-primary-dark' : 'border-transparent opacity-70'
                  }`}
                >
                  <SafeImage src={p} alt={`${service.title} thumbnail ${idx + 1}`} className="w-full h-full" />
                </button>
              ))}
            </div>
          )}

          {/* Description */}
          <p className="text-body-md text-muted leading-relaxed">{service.description}</p>

          {/* Most Popular Facilities */}
          <section className="space-y-2">
            <h2 className="font-headline text-headline-sm text-primary-dark">
              Most popular facilities
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {service.facilities.map((fac) => (
                <div
                  key={fac.label}
                  className="flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-md bg-surface-container text-on-primary-container"
                >
                  <span className="material-symbols-outlined text-[21px] text-primary-dark" aria-hidden="true">
                    {fac.icon}
                  </span>
                  <span className="text-label-sm text-center leading-tight">{fac.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Highlights */}
          <section className="space-y-2">
            <h2 className="font-headline text-headline-sm text-primary-dark">
              Estate highlights
            </h2>
            <ul className="space-y-1.5">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-body-sm text-ink">
                  <span
                    className="material-symbols-outlined text-[16px] text-primary-dark mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Mini Testimonial */}
          {service.miniTestimonial && (
            <blockquote className="p-3.5 rounded-lg bg-bg border border-border/60 space-y-1.5">
              <p className="text-body-sm text-ink italic">
                “{service.miniTestimonial.quote}”
              </p>
              <footer className="text-[11px] text-primary-dark font-semibold">
                — {service.miniTestimonial.author} · {service.miniTestimonial.event}
              </footer>
            </blockquote>
          )}

          {/* Host Row: Miss Annette */}
          <section className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-bg">
            <div className="flex items-center gap-2.5 min-w-0">
              <SafeImage
                src="/assets/images/miss-annette.png"
                alt="Miss Annette"
                className="w-11 h-11 rounded-full shrink-0"
              />
              <div className="min-w-0">
                <p className="font-body text-label-lg text-ink truncate">Miss Annette</p>
                <p className="font-body text-body-sm text-muted truncate">Owner &amp; Host</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenContact}
                aria-label="Message Miss Annette"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary hover:bg-primary-dark hover:text-on-primary-dark transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat_bubble
                </span>
              </button>
              <a
                href={APP_CONFIG.contact.phoneHref}
                aria-label="Call Miss Annette"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary hover:bg-primary-dark hover:text-on-primary-dark transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
              </a>
            </div>
          </section>
        </div>

        {/* Full-width Pill CTA */}
        <Button className="w-full" onClick={() => onBookService(service.title)}>
          <span>Request a Quote</span>
        </Button>
      </div>
    </div>
  );
}
