import React from 'react';

export function Label({ htmlFor, required = false, className = '', children }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-label-md font-semibold text-ink mb-1.5 ${className}`}
    >
      {children}
      {required && <span className="text-rose ml-0.5" aria-hidden="true">*</span>}
    </label>
  );
}
