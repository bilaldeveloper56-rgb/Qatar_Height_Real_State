import React, { useState, useEffect } from 'react';
import { Eye, Filter, Loader2, Sparkles } from 'lucide-react';
import { LightboxModal } from '../components/common/LightboxModal';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { SafeImage } from '../components/common/SafeImage';
import { api } from '../services/api';
import { fallbackGallery } from '../data/demoData';

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [galleryItems, setGalleryItems] = useState(fallbackGallery);
  const [isLoading, setIsLoading] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const categories = ['All', 'Exterior', 'Apartments', 'Interior', 'Amenities', 'Location'];

  useEffect(() => {
    const loadGallery = async () => {
      setIsLoading(true);
      try {
        const res = await api.getGallery(activeCategory);
        if (res.success && res.data) {
          setGalleryItems(res.data);
        }
      } catch (err) {
        console.warn('Failed to load gallery from API:', err.message);
        let items = [...fallbackGallery];
        if (activeCategory !== 'All') {
          items = items.filter((g) => g.category.toLowerCase() === activeCategory.toLowerCase());
        }
        setGalleryItems(items);
      } finally {
        setIsLoading(false);
      }
    };

    loadGallery();
  }, [activeCategory]);

  const handleOpenLightbox = (index) => {
    setActiveIdx(index);
    setLightboxOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* Header Banner */}
      <section className="py-16 bg-emerald-950 text-cream-100 border-b border-emerald-900 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-400 block mb-2">
            Visual Portfolio
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Property Gallery (Demo)
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 max-w-2xl mx-auto leading-relaxed">
            Illustrative property photography. Images shown are for demonstration purposes only.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wide transition-all ${
                  activeCategory === cat
                    ? 'bg-emerald-900 text-white shadow-sm ring-1 ring-emerald-800'
                    : 'bg-white text-charcoal-700 hover:bg-cream-200 border border-cream-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          {isLoading ? (
            <div className="py-24 text-center flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 text-gold-600 animate-spin mb-3" />
              <p className="text-xs text-charcoal-600">Loading gallery photos...</p>
            </div>
          ) : galleryItems.length === 0 ? (
            <div className="py-16 text-center text-xs text-charcoal-600">
              No photos found in category "{activeCategory}".
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.map((item, idx) => (
                <div
                  key={item.id || item._id}
                  onClick={() => handleOpenLightbox(idx)}
                  className="group relative aspect-[4/3] rounded-sm overflow-hidden bg-charcoal-900 cursor-pointer img-zoom-container border border-cream-300 shadow-sm"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.altText || item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    fallbackSrc="/images/placeholder-luxury.svg"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-5 text-white">
                    <div className="flex justify-end">
                      <span className="p-2 rounded-full bg-charcoal-800/80 text-gold-400">
                        <Eye className="w-4 h-4" />
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] tracking-widest uppercase font-semibold text-gold-400 block mb-1">
                        {item.category} • Demo Visual
                      </span>
                      <h4 className="font-serif text-base font-bold text-cream-100 leading-snug">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer Disclaimer */}
          <div className="pt-8">
            <DisclaimerBanner variant="inline" />
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={galleryItems}
        currentIndex={activeIdx}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setActiveIdx((prev) => (prev + 1) % galleryItems.length)}
        onPrev={() => setActiveIdx((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)}
      />
    </div>
  );
};
