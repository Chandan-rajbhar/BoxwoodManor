import React from 'react';
import { SafeImage } from '../ui/SafeImage';

const ROOT_TABS = new Set(['home', 'services', 'gallery', 'book', 'more']);

const SCREEN_TITLES = {
  services: 'Venue Services',
  gallery: 'Estate Gallery',
  book: 'Book & Inquire',
  more: 'Explore & Estate',
  about: 'About & Heritage',
  blog: 'Wedding & Event Journal',
  'blog-detail': 'Journal Story',
  testimonials: 'Guest Testimonials',
  calendar: 'Availability Calendar',
  tour: 'Schedule a Tour',
  contact: 'Contact & Location',
  faq: 'Frequently Asked Questions',
  favorites: 'Saved Favorites',
  notifications: 'Inquiry & Estate Updates',
};

/**
 * Sticky Top Header inside #app-shell (shrink-0 z-30).
 * Matches Stitch home_discover greeting header on Home, and swaps left area
 * for a Back button on inner screens.
 */
export function Header({
  screen,
  canGoBack,
  onBack,
  onNavigate,
  favoritesCount,
  unreadNotificationsCount,
  onOpenContact,
}) {
  const isRoot = ROOT_TABS.has(screen);

  if (screen === 'home') {
    return (
      <header className="shrink-0 z-30 bg-bg/95 backdrop-blur-sm px-page-margin pt-4 pb-2.5 flex items-center justify-between gap-2 border-b border-border/40">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="w-11 h-11 rounded-full overflow-hidden shadow-card shrink-0 border border-border"
            aria-label="Meet Miss Annette"
          >
            <SafeImage
              src="/assets/images/miss-annette.png"
              alt="Miss Annette"
              eager
              className="w-full h-full"
            />
          </button>
          <div className="min-w-0">
            <p className="font-headline text-headline-md text-primary-dark truncate">
              Boxwood Manor
            </p>
            <p className="font-body text-body-sm text-muted truncate">
              Pendleton, SC · Est. 1790
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('favorites')}
            aria-label={`Saved favorites (${favoritesCount})`}
            className="relative w-10 h-10 rounded-full bg-surface text-primary-dark shadow-soft flex items-center justify-center hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              favorite
            </span>
            {favoritesCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose text-on-primary-dark text-[10px] font-semibold flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('notifications')}
            aria-label={`Notifications (${unreadNotificationsCount} unread)`}
            className="relative w-10 h-10 rounded-full bg-primary text-on-primary shadow-soft flex items-center justify-center hover:bg-primary-dark hover:text-on-primary-dark transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              notifications
            </span>
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-2 w-2.5 h-2.5 rounded-full bg-rose ring-2 ring-surface" />
            )}
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="shrink-0 z-30 bg-bg/95 backdrop-blur-sm px-page-margin pt-4 pb-2.5 flex items-center justify-between gap-2 border-b border-border/50">
      <div className="flex items-center gap-2.5 min-w-0">
        {(!isRoot || canGoBack) ? (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="w-10 h-10 rounded-full bg-surface text-ink shadow-soft flex items-center justify-center hover:bg-surface-container transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chevron_left
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Boxwood Manor Home"
            className="w-10 h-10 rounded-full bg-surface p-1 shadow-soft flex items-center justify-center shrink-0 border border-border"
          >
            <img
              src="/assets/images/logo.png"
              alt="Boxwood Manor"
              className="w-full h-full object-contain"
            />
          </button>
        )}
        <h1 className="font-headline text-headline-md text-primary-dark truncate">
          {SCREEN_TITLES[screen] || 'Boxwood Manor'}
        </h1>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onNavigate('calendar')}
          aria-label="Availability calendar"
          className="w-9 h-9 rounded-full bg-surface text-primary-dark shadow-soft flex items-center justify-center hover:bg-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
            calendar_month
          </span>
        </button>
        <button
          type="button"
          onClick={onOpenContact}
          aria-label="Contact Miss Annette"
          className="w-9 h-9 rounded-full bg-primary text-on-primary shadow-soft flex items-center justify-center hover:bg-primary-dark hover:text-on-primary-dark transition-colors"
        >
          <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
            call
          </span>
        </button>
      </div>
    </header>
  );
}
