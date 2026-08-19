import React, { useState, useEffect } from 'react';
import { Building2, ImageOff } from 'lucide-react';

// Guaranteed fallback SVG Data URI in case all external and relative network requests fail
const INLINE_FALLBACK_DATA_URI = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%"><rect width="800" height="500" fill="%230B251E"/><circle cx="400" cy="220" r="45" fill="%23133B31" stroke="%23C9A86A" stroke-width="2"/><text x="400" y="320" font-family="serif" font-size="20" font-weight="bold" fill="%23C9A86A" text-anchor="middle" letter-spacing="3">ZAMUNG KOR</text><text x="400" y="350" font-family="sans-serif" font-size="12" fill="%23FAF8F5" fill-opacity="0.75" text-anchor="middle">CONCEPT ARCHITECTURAL DEMO</text></svg>`;

export const SafeImage = ({
  src,
  alt = 'ZamunG Kor Demo Visual',
  className = 'w-full h-full object-cover',
  fallbackSrc = '/images/placeholder-luxury.svg',
  aspectRatio = '',
  loading = 'lazy',
  onClick,
  showConceptBadge = false,
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorCount, setErrorCount] = useState(0);

  // Sync state if src prop changes
  useEffect(() => {
    if (src && src.trim() !== '') {
      setImgSrc(src);
      setHasError(false);
      setIsLoading(true);
      setErrorCount(0);
    } else {
      setImgSrc(fallbackSrc);
      setHasError(true);
      setIsLoading(false);
    }
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (errorCount === 0) {
      // First attempt fallback SVG asset
      setErrorCount(1);
      setImgSrc(fallbackSrc || '/images/placeholder-luxury.svg');
      setHasError(true);
      setIsLoading(false);
    } else if (errorCount === 1) {
      // Second attempt inline guaranteed data URI
      setErrorCount(2);
      setImgSrc(INLINE_FALLBACK_DATA_URI);
      setHasError(true);
      setIsLoading(false);
    } else {
      // Stop all retries to prevent infinite loops
      setIsLoading(false);
      setHasError(true);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div
      className={`relative overflow-hidden bg-charcoal-950/40 ${aspectRatio} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {/* Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 bg-emerald-950/60 animate-pulse flex items-center justify-center z-0">
          <Building2 className="w-8 h-8 text-gold-500/30 animate-pulse" />
        </div>
      )}

      {/* Main Image */}
      <img
        src={imgSrc}
        alt={alt}
        loading={loading}
        onLoad={handleLoad}
        onError={handleError}
        className={`${className} transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        {...props}
      />

      {/* Optional Concept Badge if image failed or badge requested */}
      {(hasError || showConceptBadge) && (
        <div className="absolute bottom-2 right-2 z-10 pointer-events-none">
          <span className="px-2 py-0.5 rounded text-[9px] font-semibold tracking-wider uppercase bg-emerald-950/85 text-gold-300 border border-gold-500/30 backdrop-blur-sm shadow-sm">
            Concept Visual
          </span>
        </div>
      )}
    </div>
  );
};
