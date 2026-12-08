import React, { useState, useEffect, useRef } from 'react';

/**
 * Image component with loading shimmer skeleton, eager/lazy support,
 * cached-image instant detection, and graceful fallback handling.
 * Supports natural aspect ratio (`natural`), object-fit (`fit`), and object-position (`position`).
 */
export function SafeImage({
  src,
  alt = 'Boxwood Manor estate',
  className = '',
  eager = false,
  natural = false,
  fit = 'cover',
  position = 'center',
  fallbackSrc = '/assets/images/hero-estate.jpg',
  ...props
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const imgRef = useRef(null);

  const activeSrc = errored ? fallbackSrc : src;

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [activeSrc]);

  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';
  const posClass = position === 'top' ? 'object-top' : 'object-center';

  return (
    <div className={`relative overflow-hidden bg-surface-container ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-shimmer"
        />
      )}
      <img
        ref={imgRef}
        src={activeSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!errored && fallbackSrc && activeSrc !== fallbackSrc) {
            setErrored(true);
          } else {
            setLoaded(true);
          }
        }}
        className={`${
          natural ? 'w-full h-auto block' : `w-full h-full ${fitClass} ${posClass}`
        } transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        {...props}
      />
    </div>
  );
}
