import React from 'react';
import { SERVICES, GALLERY_ITEMS } from '../data/mockData';
import { SafeImage } from '../components/ui/SafeImage';
import { EmptyState } from '../components/molecules/EmptyState';

export function FavoritesScreen({
  favorites,
  onToggleFavorite,
  onSelectService,
  onNavigate,
}) {
  const savedServices = SERVICES.filter((s) => favorites.services.includes(s.id));
  const savedPhotos = GALLERY_ITEMS.filter((p) => favorites.photos.includes(p.id));
  const total = savedServices.length + savedPhotos.length;

  if (total === 0) {
    return (
      <div className="px-page-margin pt-10 pb-6">
        <EmptyState
          icon="favorite_border"
          title="No Saved Favorites Yet"
          description="Tap the heart icon on any venue space or gallery photo to save inspiration for your celebration."
          actionLabel="Browse Venues"
          onAction={() => onNavigate('services')}
          secondaryLabel="View Gallery"
          onSecondaryAction={() => onNavigate('gallery')}
        />
      </div>
    );
  }

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-6">
      {savedServices.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-headline text-headline-md text-primary-dark">
            Saved Venue Spaces ({savedServices.length})
          </h2>
          <div className="space-y-3">
            {savedServices.map((svc) => (
              <div
                key={svc.id}
                className="rounded-xl bg-surface p-2.5 shadow-card flex items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => onSelectService(svc.id)}
                  className="shrink-0"
                >
                  <SafeImage src={svc.image} alt={svc.title} className="w-20 h-20 rounded-lg" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectService(svc.id)}
                  className="flex-1 min-w-0 text-left"
                >
                  <h3 className="font-headline text-headline-sm text-ink truncate">
                    {svc.title}
                  </h3>
                  <p className="text-body-sm text-muted">
                    {svc.startingPrice}
                    {svc.priceUnit}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFavorite('services', svc.id, svc.title)}
                  aria-label={`Remove ${svc.title}`}
                  aria-pressed="true"
                  className="w-9 h-9 rounded-full bg-bg flex items-center justify-center shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-rose"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    favorite
                  </span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {savedPhotos.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-headline text-headline-md text-primary-dark">
            Saved Gallery Inspiration ({savedPhotos.length})
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {savedPhotos.map((photo) => (
              <div
                key={photo.id}
                className="relative rounded-xl overflow-hidden bg-surface shadow-card"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="block w-full text-left"
                >
                  <SafeImage
                    src={photo.image}
                    alt={photo.title}
                    fit="contain"
                    className="w-full h-44 bg-surface-container/40"
                  />
                  <p className="p-2 text-label-sm font-semibold text-ink truncate">
                    {photo.title}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFavorite('photos', photo.id, photo.title)}
                  aria-label={`Remove ${photo.title}`}
                  aria-pressed="true"
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-surface/90 flex items-center justify-center shadow-soft"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-rose"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    favorite
                  </span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
