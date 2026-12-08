import React from 'react';
import { APP_CONFIG } from '../../config';

const DESKTOP_NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'book', label: 'Book' },
  { id: 'about', label: 'About' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Desktop top navigation bar rendered outside the 390x844 phone bezel (>= 1025px).
 */
export function DesktopTopBar({ currentScreen, onNavigate, currentTheme, onChangeTheme }) {
  return (
    <header className="desktop-topbar">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface/90 backdrop-blur-md shadow-soft border border-border/60"
      >
        <img
          src="/assets/images/logo.png"
          alt="Boxwood Manor"
          className="w-7 h-7 object-contain"
        />
        <span className="font-headline text-label-lg font-semibold text-primary-dark">
          {APP_CONFIG.brandFullName}
        </span>
      </button>

      <nav
        aria-label="Desktop quick navigation"
        className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-surface/90 backdrop-blur-md shadow-soft border border-border/60"
      >
        {DESKTOP_NAV_LINKS.map((link) => {
          const active = currentScreen === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              aria-current={active ? 'page' : undefined}
              className={`px-3 py-1 rounded-full text-label-sm font-medium transition-colors ${
                active
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'text-muted hover:text-ink hover:bg-surface-container/60'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>

      <div
        role="group"
        aria-label="Color theme switcher"
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/90 backdrop-blur-md shadow-soft border border-border/60"
      >
        {APP_CONFIG.themes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onChangeTheme(t.id)}
            title={`Theme: ${t.label}`}
            aria-label={`Switch to ${t.label} theme`}
            aria-pressed={currentTheme === t.id}
            className={`w-5 h-5 rounded-full border transition-transform ${
              currentTheme === t.id
                ? 'scale-125 border-primary-dark ring-2 ring-primary/40'
                : 'border-border'
            }`}
            style={{ backgroundColor: t.swatch }}
          />
        ))}
      </div>
    </header>
  );
}
