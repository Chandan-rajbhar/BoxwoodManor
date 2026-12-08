import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';

/**
 * Reusable portal modal sheet locked inside #app-shell.
 * Uses position: absolute, max-h-[92%], drag handle + fixed header,
 * invisible-scrollbar scrollable body, and fixed footer.
 */
export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  footer,
  children,
}) {
  const startYRef = useRef(null);
  const sheetRef = useRef(null);
  const previousFocusRef = useRef(null);
  const portalTarget =
    typeof document !== 'undefined' ? document.getElementById('app-shell') : null;

  useEffect(() => {
    if (!open) return undefined;
    previousFocusRef.current = document.activeElement;
    sheetRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open || !portalTarget) return null;

  const handleTouchStart = (e) => {
    startYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e) => {
    if (startYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? startYRef.current;
    if (endY - startYRef.current > 70) {
      onClose?.();
    }
    startYRef.current = null;
  };

  return ReactDOM.createPortal(
    <div
      className="absolute inset-0 z-[60] flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Modal sheet'}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate/45 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        tabIndex={-1}
        className="relative z-[70] w-full max-h-[92%] bg-surface rounded-t-sheet shadow-sheet flex flex-col overflow-hidden animate-sheet-up focus:outline-none"
      >
        {/* Drag handle & Header */}
        <div
          className="shrink-0 pt-2.5 pb-3 px-page-margin border-b border-border/70 bg-surface"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="w-10 h-1 rounded-full bg-border mx-auto mb-3" />
          <div className="flex items-start justify-between gap-3">
            <div>
              {title && (
                <h2 className="font-headline text-headline-md text-primary-dark">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-body-sm text-muted mt-0.5">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sheet"
              className="w-8 h-8 rounded-full bg-surface-container text-ink flex items-center justify-center hover:bg-border transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* Scrollable Body (invisible scrollbar) */}
        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar overscroll-contain px-page-margin py-4">
          {children}
        </div>

        {/* Fixed Safe-Area Footer */}
        {footer && (
          <div className="shrink-0 px-page-margin py-3 border-t border-border/70 bg-surface">
            {footer}
          </div>
        )}
      </div>
    </div>,
    portalTarget
  );
}
