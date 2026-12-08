import React, { useState } from 'react';
import { ABOUT_DATA } from '../data/mockData';
import { SafeImage } from '../components/ui/SafeImage';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export function AboutScreen({ onNavigate }) {
  const [tab, setTab] = useState('story'); // story | annette | team

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      {/* Sub-navigation Pills */}
      <div className="grid grid-cols-3 gap-2 p-1 rounded-full bg-surface-container">
        {[
          { id: 'story', label: 'Our Story' },
          { id: 'annette', label: 'Miss Annette' },
          { id: 'team', label: 'Our Team' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`h-9 rounded-full text-label-md font-semibold transition-all ${
              tab === item.id
                ? 'bg-surface text-primary-dark shadow-soft'
                : 'text-muted hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* OUR STORY & WHY CHOOSE US */}
      {tab === 'story' && (
        <div className="space-y-5 animate-fade-in">
          <div className="rounded-xl overflow-hidden bg-surface shadow-card">
            <SafeImage
              src="/assets/images/service-century-farm.webp"
              alt="Boxwood Manor 1790s Farmhouse"
              eager
              natural
              className="w-full"
            />
            <div className="p-5 space-y-3">
              <Badge tone="sage">{ABOUT_DATA.story.eyebrow}</Badge>
              <h2 className="font-headline text-headline-lg text-primary-dark">
                {ABOUT_DATA.story.title}
              </h2>
              <p className="text-body-md text-ink font-medium leading-relaxed">
                {ABOUT_DATA.story.lead}
              </p>
              {ABOUT_DATA.story.paragraphs.map((p, idx) => (
                <p key={idx} className="text-body-sm text-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <section className="space-y-3">
            <h3 className="font-headline text-headline-md text-primary-dark">
              Our Guiding Values
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {ABOUT_DATA.story.values.map((val) => (
                <div
                  key={val.title}
                  className="p-4 rounded-xl bg-surface shadow-soft border border-border/40 flex items-start gap-3"
                >
                  <span className="w-10 h-10 rounded-full bg-surface-container text-primary-dark flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {val.icon}
                    </span>
                  </span>
                  <div>
                    <h4 className="font-headline text-headline-sm text-ink">{val.title}</h4>
                    <p className="text-body-sm text-muted mt-0.5">{val.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl bg-surface p-5 shadow-card border border-border/40 space-y-3">
            <h3 className="font-headline text-headline-md text-primary-dark">
              Why Choose Boxwood Manor
            </h3>
            <ul className="space-y-2">
              {ABOUT_DATA.whyChooseUs.map((reason) => (
                <li key={reason} className="flex items-start gap-2 text-body-sm text-ink">
                  <span
                    className="material-symbols-outlined text-[18px] text-primary-dark shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
            <Button className="w-full mt-2" onClick={() => onNavigate('book')}>
              Plan Your Event With Us
            </Button>
          </section>
        </div>
      )}

      {/* MEET MISS ANNETTE */}
      {tab === 'annette' && (
        <div className="space-y-5 animate-fade-in">
          <div className="rounded-xl overflow-hidden bg-surface shadow-card">
            <SafeImage
              src={ABOUT_DATA.missAnnette.image}
              alt={ABOUT_DATA.missAnnette.name}
              eager
              natural
              className="w-full"
            />
            <div className="p-5 space-y-3">
              <Badge tone="blush">{ABOUT_DATA.missAnnette.title}</Badge>
              <h2 className="font-headline text-headline-lg text-primary-dark">
                Meet {ABOUT_DATA.missAnnette.name}
              </h2>
              {ABOUT_DATA.missAnnette.bio.map((p, idx) => (
                <p key={idx} className="text-body-sm text-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-xl overflow-hidden bg-surface shadow-card">
            <SafeImage
              src={ABOUT_DATA.missAnnette.secondaryImage}
              alt="Creative handwork and quilting at Boxwood Manor"
              natural
              className="w-full"
            />
            <div className="p-5 space-y-2.5">
              <h3 className="font-headline text-headline-sm text-primary-dark">
                Arts, Quilting &amp; Fire Song Kiln
              </h3>
              <ul className="space-y-2">
                {ABOUT_DATA.missAnnette.funFacts.map((fact) => (
                  <li key={fact} className="flex items-start gap-2 text-body-sm text-ink">
                    <span
                      className="material-symbols-outlined text-[17px] text-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      auto_awesome
                    </span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full mt-2" variant="secondary" onClick={() => onNavigate('tour')}>
                Book a Tour With Miss Annette
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* OUR TEAM */}
      {tab === 'team' && (
        <div className="space-y-4 animate-fade-in">
          <div className="rounded-xl bg-surface p-4 shadow-soft border border-border/50">
            <h2 className="font-headline text-headline-md text-primary-dark">
              Four Generations on the Farm
            </h2>
            <p className="text-body-sm text-muted mt-1">
              Preparing for an event at Boxwood Manor is a true family affair—filled with warmth, shared care, and generations of love for this land.
            </p>
          </div>

          <div className="space-y-3">
            {ABOUT_DATA.team.map((member) => (
              <article
                key={member.id}
                className="rounded-xl bg-surface p-3.5 shadow-card border border-border/40 flex gap-3.5 items-start"
              >
                <SafeImage
                  src={member.image}
                  alt={member.name}
                  position="top"
                  className="w-20 h-24 rounded-xl shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <h3 className="font-headline text-headline-sm text-ink">{member.name}</h3>
                  <p className="text-label-sm text-gold font-semibold">{member.role}</p>
                  <p className="text-body-sm text-muted leading-snug">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>

          <Button className="w-full" onClick={() => onNavigate('contact')}>
            Meet Us at the Manor
          </Button>
        </div>
      )}
    </div>
  );
}
