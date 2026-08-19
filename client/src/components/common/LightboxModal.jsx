import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const LightboxModal = ({
  isOpen,
  images = [],
  currentIndex = 0,
  onClose,
  onNext,
  onPrev,
  title = ''
}) => {
  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    },
    [isOpen, onClose, onNext, onPrev]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];
  const imageUrl = typeof currentImage === 'string' ? currentImage : currentImage?.image || currentImage?.url;
  const imageCaption = typeof currentImage === 'object' ? (currentImage.title || currentImage.altText || '') : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/95 backdrop-blur-md transition-opacity animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Image Preview Lightbox"
    >
      {/* Top Bar */}
      <div className="absolute top-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between text-white z-10 bg-gradient-to-b from-charcoal-950/80 to-transparent">
        <div>
          <h4 className="text-sm sm:text-base font-medium text-cream-100">{title || imageCaption || 'Project Preview'}</h4>
          <span className="text-xs text-cream-400">
            {currentIndex + 1} of {images.length} (Concept Demo Photography)
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-charcoal-800/80 hover:bg-gold-600 hover:text-emerald-950 text-cream-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation - Previous */}
      {images.length > 1 && (
        <button
          onClick={onPrev}
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-charcoal-900/80 hover:bg-gold-600 hover:text-emerald-950 text-cream-100 transition-all focus:outline-none focus:ring-2 focus:ring-gold-500 z-10"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Main Image Container */}
      <div className="relative max-w-5xl max-h-[80vh] px-4 sm:px-12 flex flex-col items-center justify-center">
        <img
          src={imageUrl || '/images/placeholder-luxury.svg'}
          alt={imageCaption || 'ZamunG Kor Demo'}
          onError={(e) => {
            if (e.target.src !== '/images/placeholder-luxury.svg') {
              e.target.src = '/images/placeholder-luxury.svg';
            }
          }}
          className="max-h-[75vh] w-auto object-contain rounded-sm shadow-2xl border border-charcoal-800/80 select-none"
        />
        {imageCaption && (
          <p className="mt-3 text-center text-xs sm:text-sm text-cream-300 font-light max-w-lg">
            {imageCaption}
          </p>
        )}
      </div>

      {/* Navigation - Next */}
      {images.length > 1 && (
        <button
          onClick={onNext}
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-charcoal-900/80 hover:bg-gold-600 hover:text-emerald-950 text-cream-100 transition-all focus:outline-none focus:ring-2 focus:ring-gold-500 z-10"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};
