import React from 'react';

const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'services', label: 'Services', icon: 'villa' },
  { id: 'gallery', label: 'Gallery', icon: 'photo_library' },
  { id: 'book', label: 'Book', icon: 'calendar_month' },
  { id: 'more', label: 'More', icon: 'menu' },
];

/**
 * Floating 5-tab pill bar anchored with position: absolute inside #app-shell (z-40).
 * Matches Stitch home_discover pill navigation aesthetic.
 */
export function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="absolute bottom-3.5 left-4 right-4 z-40 bg-surface/95 backdrop-blur-md rounded-full px-2 py-1.5 shadow-nav border border-border/60 flex items-center justify-between"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            aria-label={tab.label}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex items-center justify-center gap-1.5 h-10 rounded-full transition-all duration-state-change ease-state-change ${
              isActive
                ? 'bg-primary text-on-primary px-3.5 shadow-soft font-semibold'
                : 'text-muted hover:bg-surface-container/70 px-2.5'
            }`}
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              {tab.icon}
            </span>
            {isActive ? (
              <span className="font-body text-label-md whitespace-nowrap">{tab.label}</span>
            ) : (
              <span className="sr-only">{tab.label}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
