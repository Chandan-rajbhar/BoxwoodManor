import React, { useState, useMemo } from 'react';
import { SERVICES, CATEGORY_CHIPS } from '../data/mockData';
import { useDebounce } from '../hooks/useDebounce';
import { SearchBar } from '../components/molecules/SearchBar';
import { ServiceCard } from '../components/molecules/ServiceCard';
import { EmptyState } from '../components/molecules/EmptyState';

/**
 * Grid of all 7 Boxwood Manor services with category filter & debounced search.
 */
export function ServicesScreen({
  onSelectService,
  onBookService,
  favorites,
  onToggleFavorite,
}) {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 200);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const matchCat = category === 'all' || s.category === category;
      const matchQ =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, debouncedQuery]);

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      <div className="space-y-3">
        <p className="text-body-sm text-muted">
          Explore our 7 signature event &amp; venue offerings at our 1790s Pendleton estate.
        </p>

        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Filter by wedding, reunion, shower..."
          ariaLabel="Filter venue services"
          className="!h-11"
        />

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORY_CHIPS.map((chip) => {
            const active = category === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setCategory(chip.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-label-md shrink-0 transition-colors ${
                  active
                    ? 'bg-primary text-on-primary font-semibold shadow-soft'
                    : 'bg-surface text-muted border border-border hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {chip.icon}
                </span>
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="search_off"
          title="No services match your search"
          description="Clear your search or category filter to view all 7 Boxwood Manor services."
          actionLabel="Show all 7 services"
          onAction={() => {
            setCategory('all');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((svc) => (
            <ServiceCard
              key={svc.id}
              service={svc}
              variant="detailed"
              isFavorite={favorites.services.includes(svc.id)}
              onSelect={onSelectService}
              onToggleFavorite={onToggleFavorite}
              onRequestQuote={onBookService}
            />
          ))}
        </div>
      )}
    </div>
  );
}
