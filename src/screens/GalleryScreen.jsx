import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/mockData';
import { SafeImage } from '../components/ui/SafeImage';

/**
 * Masonry Photo Gallery with category filters (Weddings, Gardens, Interiors, Events)
 * and a full-screen Lightbox supporting swipe navigation and zoom inside #app-shell.
 */
export function GalleryScreen({ favorites, onToggleFavorite }) {
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef(null);

  const filtered =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    setZoomed(false);
  }, [lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, filtered.length]);

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;
  const portalTarget =
    typeof document !== 'undefined' ? document.getElementById('app-shell') : null;

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-4">
      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {GALLERY_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              className={`h-9 px-4 rounded-full text-label-md shrink-0 transition-colors ${
                active
                  ? 'bg-primary text-on-primary font-semibold shadow-soft'
                  : 'bg-surface text-muted border border-border hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Masonry Photo Grid */}
      <div className="masonry-grid">
        {filtered.map((item, idx) => {
          const isFav = favorites.photos.includes(item.id);
          return (
            <article
              key={item.id}
              className="masonry-item relative rounded-xl overflow-hidden bg-surface shadow-card group"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="block w-full text-left"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  natural
                  className="w-full"
                />
                <div className="p-2.5 bg-surface">
                  <p className="font-headline text-label-md text-ink truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-muted">{item.category}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite('photos', item.id, item.title)}
                aria-label={isFav ? `Unsave ${item.title}` : `Save ${item.title}`}
                aria-pressed={isFav}
                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/90 flex items-center justify-center shadow-soft"
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    isFav ? 'text-rose' : 'text-muted'
                  }`}
                  style={isFav ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  aria-hidden="true"
                >
                  favorite
                </span>
              </button>
            </article>
          );
        })}
      </div>

      {/* Full-Screen Lightbox inside #app-shell */}
      {activePhoto &&
        portalTarget &&
        ReactDOM.createPortal(
          <div
            className="absolute inset-0 z-[75] bg-slate/95 text-on-primary-dark flex flex-col justify-between animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null || zoomed) return;
              const diff = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
              if (diff < -45) {
                setLightboxIdx((i) => (i + 1) % filtered.length);
              } else if (diff > 45) {
                setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length);
              }
              touchStartX.current = null;
            }}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 pt-5 pb-3">
              <span className="text-label-sm text-on-primary-dark/80">
                {lightboxIdx + 1} / {filtered.length} · {activePhoto.category}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="w-9 h-9 rounded-full bg-surface/15 flex items-center justify-center hover:bg-surface/25"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {zoomed ? 'zoom_out' : 'zoom_in'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onToggleFavorite('photos', activePhoto.id, activePhoto.title)
                  }
                  aria-label="Favorite photo"
                  className="w-9 h-9 rounded-full bg-surface/15 flex items-center justify-center hover:bg-surface/25"
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      favorites.photos.includes(activePhoto.id)
                        ? 'text-secondary'
                        : 'text-on-primary-dark'
                    }`}
                    style={
                      favorites.photos.includes(activePhoto.id)
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                    aria-hidden="true"
                  >
                    favorite
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-full bg-surface/15 flex items-center justify-center hover:bg-surface/25"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>

            {/* Image Viewport with Zoom */}
            <div
              className="flex-1 min-h-0 flex items-center justify-center overflow-auto no-scrollbar px-3 relative"
              onDoubleClick={() => setZoomed((z) => !z)}
            >
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-full max-w-full rounded-lg object-contain transition-transform duration-300 cursor-zoom-in ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                }`}
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate/65 text-on-primary-dark flex items-center justify-center hover:bg-slate/85"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((i) => (i + 1) % filtered.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate/65 text-on-primary-dark flex items-center justify-center hover:bg-slate/85"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            {/* Caption */}
            <div className="px-5 pt-3 pb-6 bg-gradient-to-t from-slate to-transparent space-y-1">
              <h3 className="font-headline text-headline-sm text-on-primary-dark">
                {activePhoto.title}
              </h3>
              <p className="text-body-sm text-on-primary-dark/80">{activePhoto.caption}</p>
            </div>
          </div>,
          portalTarget
        )}
    </div>
  );
}
