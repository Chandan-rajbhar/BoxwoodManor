import React from 'react';

/**
 * Toast container anchored with position: absolute inside #app-shell (z-[80]).
 */
export function ToastContainer({ toasts, onDismiss }) {
  if (!toasts?.length) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none absolute top-16 left-4 right-4 z-[80] flex flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto animate-fade-in flex items-center gap-2.5 px-4 py-3 rounded-lg bg-slate text-on-primary-dark shadow-nav"
        >
          <span
            className="material-symbols-outlined text-[18px] text-secondary shrink-0"
            aria-hidden="true"
          >
            {toast.icon || (toast.type === 'error' ? 'error' : 'check_circle')}
          </span>
          <p className="flex-1 text-body-sm font-medium leading-snug">{toast.message}</p>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="text-on-primary-dark/70 hover:text-on-primary-dark p-0.5"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      ))}
    </div>
  );
}
