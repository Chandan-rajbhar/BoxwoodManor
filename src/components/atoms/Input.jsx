import React from 'react';

export const Input = React.forwardRef(function Input(
  { className = '', invalid = false, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`w-full h-11 px-3.5 rounded-md bg-bg border text-body-md text-ink placeholder:text-subtle transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed ${
        invalid
          ? 'border-rose focus:border-rose'
          : 'border-border focus:border-primary-dark'
      } ${className}`}
      {...props}
    />
  );
});

export const Select = React.forwardRef(function Select(
  { className = '', invalid = false, children, ...props },
  ref
) {
  return (
    <select
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`w-full h-11 px-3.5 rounded-md bg-bg border text-body-md text-ink transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed ${
        invalid
          ? 'border-rose focus:border-rose'
          : 'border-border focus:border-primary-dark'
      } ${className}`}
      {...props}
    >
      {children}
    </select>
  );
});

export const Textarea = React.forwardRef(function Textarea(
  { className = '', invalid = false, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`w-full p-3.5 rounded-md bg-bg border text-body-md text-ink placeholder:text-subtle transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed ${
        invalid
          ? 'border-rose focus:border-rose'
          : 'border-border focus:border-primary-dark'
      } ${className}`}
      {...props}
    />
  );
});
