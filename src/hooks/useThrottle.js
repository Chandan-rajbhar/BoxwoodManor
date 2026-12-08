import { useRef, useCallback } from 'react';

/**
 * Throttles frequent callbacks (e.g. scroll or resize handlers) to once per interval.
 */
export function useThrottle(callback, limitMs = 100) {
  const lastRunRef = useRef(0);
  const timeoutRef = useRef(null);

  return useCallback(
    (...args) => {
      const now = Date.now();
      const remaining = limitMs - (now - lastRunRef.current);

      if (remaining <= 0) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        lastRunRef.current = now;
        callback(...args);
      } else if (!timeoutRef.current) {
        timeoutRef.current = setTimeout(() => {
          lastRunRef.current = Date.now();
          timeoutRef.current = null;
          callback(...args);
        }, remaining);
      }
    },
    [callback, limitMs]
  );
}
