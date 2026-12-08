import { useEffect, useCallback } from 'react';
import { useThrottle } from './useThrottle';

/**
 * Computes mobile-safe viewport height (--app-h) from window.visualViewport
 * and desktop phone-bezel scale (--frame-scale) with throttled resize handling.
 */
export function useAppShell() {
  const updateMetrics = useCallback(() => {
    const root = document.documentElement;
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    root.style.setProperty('--app-h', `${Math.round(vh)}px`);

    const scale = Math.min(0.88, Math.max(0.55, (window.innerHeight - 56) / 872));
    root.style.setProperty('--frame-scale', scale.toFixed(4));
  }, []);

  const throttledUpdate = useThrottle(updateMetrics, 80);

  useEffect(() => {
    updateMetrics();
    window.addEventListener('resize', throttledUpdate);
    window.visualViewport?.addEventListener('resize', throttledUpdate);

    return () => {
      window.removeEventListener('resize', throttledUpdate);
      window.visualViewport?.removeEventListener('resize', throttledUpdate);
    };
  }, [updateMetrics, throttledUpdate]);
}
