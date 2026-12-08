import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/mockData';
import { Button } from '../components/ui/Button';

export function FaqScreen({ onNavigate }) {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-4">
      <div className="rounded-xl bg-surface p-4 shadow-soft border border-border/50">
        <h2 className="font-headline text-headline-md text-primary-dark">
          Planning Questions Answered
        </h2>
        <p className="text-body-sm text-muted mt-1">
          Everything you need to know about capacity, catering, outside vendors, parking, and estate policies.
        </p>
      </div>

      <div className="space-y-2.5">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-xl bg-surface shadow-soft border border-border/50 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-trigger-${item.id}`}
                className="w-full p-4 text-left flex items-start justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {item.category}
                  </span>
                  <h3 className="font-headline text-headline-sm text-ink mt-0.5">
                    {item.question}
                  </h3>
                </div>
                <span
                  className={`material-symbols-outlined text-[22px] text-primary-dark shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  className="px-4 pb-4 text-body-sm text-muted leading-relaxed border-t border-border/40 pt-3 animate-fade-in"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Button className="w-full" onClick={() => onNavigate('book')}>
        Still Have Questions? Ask Miss Annette
      </Button>
    </div>
  );
}
