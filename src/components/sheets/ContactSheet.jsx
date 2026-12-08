import React from 'react';
import { BottomSheet } from './BottomSheet';
import { APP_CONFIG } from '../../config';
import { SafeImage } from '../ui/SafeImage';
import { Button } from '../ui/Button';

export function ContactSheet({ open, onClose, onNavigate }) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Connect with Miss Annette"
      subtitle={APP_CONFIG.contact.hostTitle}
      footer={
        <Button
          className="w-full"
          onClick={() => {
            onClose();
            onNavigate('book');
          }}
        >
          <span>Request a Custom Quote</span>
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-bg">
          <SafeImage
            src="/assets/images/miss-annette.png"
            alt={APP_CONFIG.contact.hostName}
            className="w-14 h-14 rounded-full shrink-0"
          />
          <div>
            <p className="font-headline text-headline-sm text-primary-dark">
              {APP_CONFIG.contact.hostName}
            </p>
            <p className="text-body-sm text-muted">
              6th-generation steward of Boxwood Manor in Pendleton, SC.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <a
            href={APP_CONFIG.contact.phoneHref}
            className="flex items-center justify-between p-3.5 rounded-lg bg-surface border border-border hover:bg-bg transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-surface-container text-primary-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
              </span>
              <div>
                <p className="text-label-md font-semibold text-ink">Call the Estate</p>
                <p className="text-body-sm text-muted">{APP_CONFIG.contact.phoneDisplay}</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-muted text-[20px]" aria-hidden="true">
              arrow_forward_ios
            </span>
          </a>

          <a
            href={APP_CONFIG.contact.emailHref}
            className="flex items-center justify-between p-3.5 rounded-lg bg-surface border border-border hover:bg-bg transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-surface-container text-primary-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  mail
                </span>
              </span>
              <div>
                <p className="text-label-md font-semibold text-ink">Email Boxwood Manor</p>
                <p className="text-body-sm text-muted">{APP_CONFIG.contact.email}</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-muted text-[20px]" aria-hidden="true">
              arrow_forward_ios
            </span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('tour');
            }}
            className="flex items-center justify-between p-3.5 rounded-lg bg-surface border border-border hover:bg-bg transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-surface-container text-primary-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  event_available
                </span>
              </span>
              <div>
                <p className="text-label-md font-semibold text-ink">Schedule a Venue Tour</p>
                <p className="text-body-sm text-muted">Walk the gardens &amp; 1790s farmhouse</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-muted text-[20px]" aria-hidden="true">
              arrow_forward_ios
            </span>
          </button>

          <a
            href={APP_CONFIG.address.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-lg bg-surface border border-border hover:bg-bg transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-surface-container text-primary-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  directions
                </span>
              </span>
              <div>
                <p className="text-label-md font-semibold text-ink">Get Directions</p>
                <p className="text-body-sm text-muted">{APP_CONFIG.address.full}</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-muted text-[20px]" aria-hidden="true">
              open_in_new
            </span>
          </a>
        </div>
      </div>
    </BottomSheet>
  );
}
