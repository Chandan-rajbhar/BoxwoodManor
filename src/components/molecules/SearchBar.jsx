import React from 'react';

/**
 * Shared debounced-ready search input used on Home and Services screens.
 */
export function SearchBar({
  value,
  onChange,
  placeholder = 'Search...',
  ariaLabel = 'Search',
  className = '',
}) {
  return (
    <label
      className={`flex items-center gap-2.5 h-12 px-4 rounded-md bg-surface-container text-on-primary-container focus-within:ring-2 focus-within:ring-primary-dark/40 transition-shadow ${className}`}
    >
      <span
        className="material-symbols-outlined text-[20px] text-primary-dark shrink-0"
        aria-hidden="true"
      >
        search
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full bg-transparent border-none p-0 text-body-md text-ink placeholder:text-muted focus:outline-none focus:ring-0"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="text-muted hover:text-ink p-1 rounded-full"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            close
          </span>
        </button>
      )}
    </label>
  );
}
