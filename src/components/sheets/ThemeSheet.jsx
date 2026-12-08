import React from 'react';
import { BottomSheet } from './BottomSheet';
import { APP_CONFIG } from '../../config';
import { Button } from '../ui/Button';

export function ThemeSheet({ open, onClose, currentTheme, onChangeTheme }) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Estate Palette"
      subtitle="Switch the seasonal color theme across the app"
      footer={
        <Button className="w-full" variant="secondary" onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="space-y-3">
        {APP_CONFIG.themes.map((theme) => {
          const active = currentTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onChangeTheme(theme.id)}
              className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${
                active
                  ? 'border-primary-dark bg-surface-container/60'
                  : 'border-border bg-surface hover:bg-bg'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-full border border-border shadow-soft"
                  style={{ backgroundColor: theme.swatch }}
                />
                <span className="font-body text-label-lg text-ink">{theme.label}</span>
              </div>
              {active && (
                <span
                  className="material-symbols-outlined text-primary-dark text-[22px]"
                  aria-hidden="true"
                >
                  check_circle
                </span>
              )}
            </button>
          );
        })}
      </div>
    </BottomSheet>
  );
}
