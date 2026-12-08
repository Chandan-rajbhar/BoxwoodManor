import { useState, useEffect } from 'react';

/**
 * Debounces fast-changing values (e.g. search queries & filters) to prevent redundant work.
 */
export function useDebounce(value, delayMs = 220) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debouncedValue;
}
