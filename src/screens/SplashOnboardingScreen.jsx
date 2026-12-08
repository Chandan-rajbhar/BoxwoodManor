import React from 'react';
import { SafeImage } from '../components/ui/SafeImage';
import { Button } from '../components/ui/Button';

/**
 * Welcome / Onboarding Screen matching Stitch onboarding_welcome/code.html
 * Top 60% full-bleed photo with rounded bottom & botanical corner accent,
 * bottom white sheet with Playfair Display headline and pill CTA.
 */
export function SplashOnboardingScreen({ onComplete, onBookDirect }) {
  return (
    <div className="min-h-full w-full bg-surface flex flex-col justify-between">
      {/* Top Full-bleed Photo with rounded bottom edge & subtle botanical corner accent */}
      <section className="relative w-full h-[58%] min-h-[380px] overflow-hidden rounded-b-xl bg-surface-container shrink-0">
        <SafeImage
          src="/assets/images/onboarding-welcome.jpg"
          alt="Bride at Boxwood Manor in Pendleton, South Carolina"
          eager
          className="w-full h-full object-top"
        />
        {/* Soft botanical floral accent in top-left corner */}
        <div className="pointer-events-none absolute top-0 left-0 w-36 h-36 opacity-85">
          <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M-8 24C18 14 44 20 56 40C32 48 12 42 -8 24Z" fill="var(--color-bg)" fillOpacity="0.72" />
            <path d="M12 -6C34 10 38 36 22 56C4 40 0 14 12 -6Z" fill="var(--color-surface-container)" fillOpacity="0.78" />
            <circle cx="24" cy="24" r="10" fill="var(--color-bg)" fillOpacity="0.78" />
            <circle cx="44" cy="14" r="6" fill="var(--color-secondary)" fillOpacity="0.7" />
            <circle cx="14" cy="48" r="5" fill="var(--color-primary)" fillOpacity="0.6" />
          </svg>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-sm text-primary-dark font-body text-label-sm font-semibold shadow-soft">
            Est. 1790 · Pendleton, SC
          </span>
        </div>
      </section>

      {/* Bottom White Sheet */}
      <section className="flex-1 bg-surface px-page-margin pt-6 pb-6 flex flex-col justify-between gap-4">
        <div className="text-center flex flex-col items-center gap-2.5">
          <h1 className="font-headline text-display-lg-mobile text-ink text-balance">
            Find the perfect venue for your{' '}
            <span className="text-primary-dark">wedding</span>
          </h1>
          <p className="font-body text-body-md text-muted text-pretty max-w-[290px]">
            Celebrate amidst 1790s Southern heritage, ancient oaks, and English boxwood gardens while Miss Annette helps guide every detail.
          </p>
        </div>

        <div className="w-full space-y-2.5">
          <Button className="w-full" onClick={onComplete}>
            <span>Find the venue</span>
          </Button>
          <button
            type="button"
            onClick={onBookDirect}
            className="w-full py-2 text-center font-body text-label-md text-primary-dark hover:underline"
          >
            Or request a custom quote now
          </button>
        </div>
      </section>
    </div>
  );
}
