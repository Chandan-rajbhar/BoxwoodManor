import React, { useId } from 'react';
import { Label } from '../atoms/Label';

/**
 * Accessible form field wrapper pairing <label>, input/select/textarea,
 * helper hint, and aria-describedby validation error text.
 */
export function FormField({
  label,
  required = false,
  error,
  hint,
  id,
  className = '',
  children,
}) {
  const autoId = useId();
  const fieldId = id || autoId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(' ');

  const enhancedChild = React.isValidElement(children)
    ? React.cloneElement(children, {
        id: children.props.id || fieldId,
        invalid: Boolean(error),
        'aria-describedby': describedBy || undefined,
      })
    : children;

  return (
    <div className={className}>
      {label && (
        <Label htmlFor={fieldId} required={required}>
          {label}
        </Label>
      )}
      {enhancedChild}
      {hint && !error && (
        <p id={hintId} className="text-[11px] text-muted mt-1">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-body-sm text-rose mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
