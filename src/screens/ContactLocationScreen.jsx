import React from 'react';
import { APP_CONFIG } from '../config';
import { Button } from '../components/ui/Button';

export function ContactLocationScreen({ onNavigate }) {
  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      {/* Address & Quick Tap Actions */}
      <div className="rounded-xl bg-surface p-5 shadow-card border border-border/50 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-surface-container p-1.5 flex items-center justify-center shrink-0">
            <img
              src="/assets/images/logo.png"
              alt="Boxwood Manor Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h2 className="font-headline text-headline-md text-primary-dark">
              {APP_CONFIG.brandFullName}
            </h2>
            <p className="text-body-sm text-muted">{APP_CONFIG.regionLine}</p>
          </div>
        </div>

        <div className="space-y-2.5">
          <a
            href={APP_CONFIG.contact.phoneHref}
            className="flex items-center justify-between p-3.5 rounded-lg bg-bg hover:bg-surface-container/70 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
              </span>
              <div>
                <p className="text-label-sm text-muted">Tap to Call</p>
                <p className="text-label-lg font-semibold text-ink">
                  {APP_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary-dark text-[18px]" aria-hidden="true">
              chevron_right
            </span>
          </a>

          <a
            href={APP_CONFIG.contact.emailHref}
            className="flex items-center justify-between p-3.5 rounded-lg bg-bg hover:bg-surface-container/70 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  mail
                </span>
              </span>
              <div>
                <p className="text-label-sm text-muted">Tap to Email</p>
                <p className="text-label-md font-semibold text-ink">
                  {APP_CONFIG.contact.email}
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary-dark text-[18px]" aria-hidden="true">
              chevron_right
            </span>
          </a>

          <div className="flex items-start gap-3 p-3.5 rounded-lg bg-bg">
            <span className="w-10 h-10 rounded-full bg-surface-container text-primary-dark flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                location_on
              </span>
            </span>
            <div>
              <p className="text-label-sm text-muted">Estate Address</p>
              <p className="text-label-md font-semibold text-ink">
                {APP_CONFIG.address.full}
              </p>
              <p className="text-body-sm text-muted mt-0.5">
                Minutes from Clemson University, Anderson &amp; I-85
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Map + Get Directions */}
      <div className="rounded-xl bg-surface overflow-hidden shadow-card border border-border/50">
        <div className="relative h-52 bg-surface-container">
          <iframe
            title="Boxwood Manor Location Map"
            src={APP_CONFIG.address.mapEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="p-4 flex items-center justify-between gap-3">
          <p className="text-body-sm text-muted">1790 Boxwood Mnr, Pendleton, SC</p>
          <a
            href={APP_CONFIG.address.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-primary text-on-primary text-label-md font-semibold shadow-soft hover:bg-primary-dark hover:text-on-primary-dark transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              directions
            </span>
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      {/* Social Links */}
      <div className="rounded-xl bg-surface p-4 shadow-soft border border-border/50 space-y-3">
        <h3 className="font-headline text-headline-sm text-primary-dark">
          Follow Boxwood Manor
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={APP_CONFIG.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 h-11 rounded-full bg-surface-container text-ink text-label-md font-semibold hover:bg-border transition-colors"
          >
            <span>Facebook</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              open_in_new
            </span>
          </a>
          <a
            href={APP_CONFIG.social.pinterest}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 h-11 rounded-full bg-surface-container text-ink text-label-md font-semibold hover:bg-border transition-colors"
          >
            <span>Pinterest</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              open_in_new
            </span>
          </a>
        </div>
      </div>

      <Button className="w-full" onClick={() => onNavigate('book')}>
        Send a Booking Inquiry
      </Button>
    </div>
  );
}
