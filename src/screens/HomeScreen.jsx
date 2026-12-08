import React, { useState, useMemo } from 'react';
import {
  HERO_SLIDES,
  PERFECT_FOR_CARDS,
  CATEGORY_CHIPS,
  SERVICES,
  TESTIMONIALS,
  BLOG_POSTS,
} from '../data/mockData';
import { useDebounce } from '../hooks/useDebounce';
import { SafeImage } from '../components/ui/SafeImage';
import { Button } from '../components/ui/Button';
import { SearchBar } from '../components/molecules/SearchBar';
import { ServiceCard } from '../components/molecules/ServiceCard';
import { NewsletterBox } from '../components/molecules/NewsletterBox';
import { EmptyState } from '../components/molecules/EmptyState';

export function HomeScreen({
  onNavigate,
  onSelectService,
  onSelectBlog,
  favorites,
  onToggleFavorite,
  onToast,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const debouncedQuery = useDebounce(searchQuery, 200);

  const heroFeature = HERO_SLIDES[2] || HERO_SLIDES[0];

  const filteredServices = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      const matchesCat = activeCategory === 'all' || svc.category === activeCategory;
      const matchesSearch =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.summary.toLowerCase().includes(q) ||
        svc.shortTag.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, debouncedQuery]);

  return (
    <div className="space-y-7 pb-6">
      {/* 1. Fixed Hero Feature Card */}
      <section className="px-page-margin pt-3">
        <div className="w-full h-[272px] flex flex-col rounded-xl overflow-hidden shadow-card bg-primary-dark">
          {/* Top Photo Area */}
          <div className="relative flex-1 min-h-0 bg-surface-container">
            <SafeImage
              src={heroFeature.image}
              alt={heroFeature.title}
              eager
              className="w-full h-full"
            />
          </div>

          {/* Bottom Dark Olive Content Panel */}
          <div className="shrink-0 px-4 py-3 space-y-2 bg-primary-dark">
            <h1 className="font-headline text-headline-sm leading-snug text-on-primary-dark line-clamp-2">
              {heroFeature.title}
            </h1>
            <Button
              size="md"
              onClick={() => onNavigate('book')}
              className="w-full !h-10"
            >
              <span>{heroFeature.ctaLabel}</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Search Bar + Stitch Circular Category Chips */}
      <section className="px-page-margin space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search weddings, lawns, reunions, showers..."
          ariaLabel="Search venue services"
        />

        {/* Circular Category Chips matching Stitch home_discover */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORY_CHIPS.map((chip) => {
            const selected = activeCategory === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveCategory(chip.id)}
                className="flex flex-col items-center gap-1 shrink-0 min-w-[54px]"
              >
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-state-change ${selected
                    ? 'bg-primary text-on-primary shadow-card'
                    : 'bg-surface text-muted shadow-soft hover:bg-surface-container'
                    }`}
                >
                  <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                    {chip.icon}
                  </span>
                </span>
                <span
                  className={`text-label-sm ${selected ? 'text-primary-dark font-semibold' : 'text-muted'
                    }`}
                >
                  {chip.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Services Preview Grid (Stitch Elevated Cards) */}
      <section className="px-page-margin space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-headline-md text-primary-dark">
            {activeCategory === 'all' ? 'What We Offer For You' : 'Filtered Services'}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="text-label-md text-primary-dark font-semibold hover:underline"
          >
            View all
          </button>
        </div>

        {filteredServices.length === 0 ? (
          <EmptyState
            icon="search_off"
            title="No matching spaces found"
            description="Try clearing your filter to explore all 7 Boxwood Manor offerings."
            actionLabel="Reset filters"
            onAction={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredServices.slice(0, 2).map((svc) => (
              <ServiceCard
                key={svc.id}
                service={svc}
                variant="compact"
                isFavorite={favorites.services.includes(svc.id)}
                onSelect={onSelectService}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </section>

      {/* 4. Welcome & Heritage Story Section (Clean Summary; full story on AboutScreen) */}
      <section className="px-page-margin">
        <div className="rounded-xl bg-surface p-5 shadow-card space-y-3 border border-border/50">
          <h2 className="font-headline text-headline-lg text-primary-dark">
            Welcome to Boxwood Manor
          </h2>
          <p className="text-body-sm text-muted leading-relaxed line-clamp-2">
            A historic 1790s century-farm estate in Pendleton, SC preserved across six generations.
          </p>
          <div className="pt-1 flex items-center gap-2">
            <Button size="md" variant="secondary" onClick={() => onNavigate('about')}>
              Our Heritage Story
            </Button>
            <Button size="md" variant="outline" onClick={() => onNavigate('calendar')}>
              Check Dates
            </Button>
          </div>
        </div>
      </section>

      {/* 5. "The Perfect Place For..." Cards (Clean 1-per-row cards; full details on ServiceDetailScreen) */}
      <section className="px-page-margin space-y-3">
        <h2 className="font-headline text-headline-md text-primary-dark">
          The Perfect Place For…
        </h2>

        <div className="space-y-3">
          {PERFECT_FOR_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectService(card.targetServiceId)}
              className="w-full text-left bg-surface rounded-xl p-2.5 shadow-card border border-border/40 flex items-center gap-3 hover:bg-surface-container/30 transition-colors"
            >
              <div className="w-20 shrink-0 rounded-lg overflow-hidden bg-surface-container/35">
                <SafeImage
                  src={card.image}
                  alt={card.title}
                  natural
                  className="w-full"
                />
              </div>
              <div className="min-w-0 flex-1 flex items-center justify-between gap-2 pr-1">
                <div className="min-w-0">
                  <h3 className="font-headline text-headline-sm text-ink truncate">
                    {card.title}
                  </h3>
                  <p className="text-body-sm text-muted mt-0.5">Explore space</p>
                </div>
                <span
                  className="material-symbols-outlined text-[18px] text-primary-dark shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Testimonials (2 clean cards in 1 row; full reviews on TestimonialsScreen) */}
      <section className="px-page-margin space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-headline-md text-primary-dark">
            Kind Words From Guests
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('testimonials')}
            className="text-label-md text-primary-dark font-semibold hover:underline"
          >
            All reviews
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {TESTIMONIALS.slice(0, 2).map((rev) => (
            <article
              key={rev.id}
              className="bg-surface rounded-xl p-3 shadow-card border border-border/40 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-0.5 text-gold">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-[13px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-body-sm text-ink italic leading-snug line-clamp-3">
                  “{rev.quote}”
                </p>
              </div>
              <div className="pt-2 border-t border-border/60 flex items-center gap-1.5 min-w-0">
                {rev.avatar && (
                  <SafeImage
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-6 h-6 rounded-full shrink-0"
                  />
                )}
                <p className="text-[11px] font-semibold text-primary-dark truncate">
                  {rev.name}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Latest Blog Posts (2 clean cards in a row; all articles on BlogScreen) */}
      <section className="px-page-margin space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-headline-md text-primary-dark">
            Latest News
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="text-label-md text-primary-dark font-semibold hover:underline"
          >
            All posts
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {BLOG_POSTS.slice(0, 2).map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onSelectBlog(post.id)}
              className="text-left bg-surface rounded-xl p-2 shadow-card border border-border/40 flex flex-col gap-2 hover:bg-surface-container/30 transition-colors"
            >
              <SafeImage
                src={post.image}
                alt={post.title}
                className="w-full h-24 rounded-lg shrink-0"
              />
              <div className="px-1 pb-1 space-y-1">
                <p className="text-[10px] text-muted">{post.date}</p>
                <h3 className="font-headline text-label-md font-semibold text-ink leading-snug line-clamp-2">
                  {post.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 8. Newsletter Signup */}
      <section className="px-page-margin">
        <NewsletterBox
          compact
          description="Open-date alerts & seasonal manor notes."
          onToast={onToast}
        />
      </section>

      {/* 9. Closing Call-to-Action Banner */}
      <section className="px-page-margin">
        <div className="relative rounded-xl overflow-hidden bg-hero text-on-hero p-5 shadow-card space-y-3">
          <h2 className="font-headline text-headline-lg text-on-hero">
            Your story belongs here.
          </h2>
          <div className="flex flex-wrap gap-2.5">
            <Button size="md" onClick={() => onNavigate('book')}>
              Book Your Event
            </Button>
            <Button
              size="md"
              variant="secondary"
              onClick={() => onNavigate('tour')}
            >
              Schedule a Tour
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
