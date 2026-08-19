import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Bed,
  Bath,
  Maximize2,
  Layers,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  FileText,
  ShieldAlert,
  Loader2,
  Calendar,
  Sparkles,
  Info
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { LightboxModal } from '../components/common/LightboxModal';
import { EnquiryForm } from '../components/enquiry/EnquiryForm';
import { WhatsAppButton } from '../components/enquiry/WhatsAppButton';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { SafeImage } from '../components/common/SafeImage';
import { api } from '../services/api';
import { fallbackApartments } from '../data/demoData';

export const ApartmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apartment, setApartment] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadApartment = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await api.getApartmentById(id);
        if (res.success && res.data) {
          setApartment(res.data);
        } else {
          throw new Error('Apartment details not found');
        }
      } catch (err) {
        console.warn('API getApartmentById failed, trying fallback:', err.message);
        const fallback = fallbackApartments.find((a) => a.id === id || a._id === id);
        if (fallback) {
          setApartment(fallback);
        } else {
          setError('Apartment details could not be located.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadApartment();
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FAF8F5]">
        <Loader2 className="w-10 h-10 text-gold-600 animate-spin mb-4" />
        <p className="text-sm text-charcoal-700 font-medium">Loading apartment specifications...</p>
      </div>
    );
  }

  if (error || !apartment) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-[#FAF8F5]">
        <div className="max-w-md bg-white p-8 rounded border border-cream-300 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-emerald-950 mb-2">Apartment Not Found</h2>
          <p className="text-xs text-charcoal-600 mb-6">
            The requested unit record is unavailable or has been removed from the demo listing dataset.
          </p>
          <Button to="/apartments" variant="primary" size="md" icon={ArrowLeft} iconPosition="left">
            Back to All Listings
          </Button>
        </div>
      </div>
    );
  }

  const {
    title,
    type,
    bedrooms,
    bathrooms,
    area,
    floor,
    status,
    images = [],
    features = [],
    description
  } = apartment;

  const mainImage = images[activeImageIdx] || images[0] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop';

  const statusVariant = {
    Available: 'available',
    Reserved: 'reserved',
    Sold: 'sold'
  }[status] || 'neutral';

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/apartments"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 hover:text-gold-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Apartment Listings</span>
          </Link>

          <Badge variant="demo" size="sm">
            Demo Listing
          </Badge>
        </div>

        {/* Top Header & Specs Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-sm border border-cream-300 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-cream-200">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 bg-gold-500/10 px-2.5 py-0.5 rounded">
                  {type}
                </span>
                <span className="text-xs text-charcoal-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-600" />
                  Danish Abad, Peshawar
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-emerald-950">
                {title}
              </h1>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs text-charcoal-500 font-medium">Availability Status:</span>
                <Badge variant={statusVariant} size="sm">
                  {status} (Demo)
                </Badge>
              </div>
              <div className="text-sm font-semibold text-emerald-950 bg-gold-500/10 px-3 py-1 rounded border border-gold-500/20">
                Price: Contact for current information
              </div>
            </div>
          </div>

          {/* Quick Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            <div className="p-4 bg-cream-50 rounded border border-cream-200 text-center">
              <Bed className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-base font-serif font-bold text-emerald-950 block">
                {bedrooms === 0 ? 'Studio' : `${bedrooms} Bedroom`}
              </span>
              <span className="text-[11px] text-charcoal-500">Bedrooms</span>
            </div>

            <div className="p-4 bg-cream-50 rounded border border-cream-200 text-center">
              <Bath className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-base font-serif font-bold text-emerald-950 block">
                {bathrooms} Bathroom{bathrooms > 1 ? 's' : ''}
              </span>
              <span className="text-[11px] text-charcoal-500">Bathrooms</span>
            </div>

            <div className="p-4 bg-cream-50 rounded border border-cream-200 text-center">
              <Layers className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-base font-serif font-bold text-emerald-950 block">
                Floor {floor}
              </span>
              <span className="text-[11px] text-charcoal-500">Building Level</span>
            </div>

            <div className="p-4 bg-cream-50 rounded border border-cream-200 text-center">
              <Maximize2 className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-base font-serif font-bold text-emerald-950 block truncate">
                To be confirmed
              </span>
              <span className="text-[11px] text-charcoal-500">{area || 'Approximate Area'}</span>
            </div>
          </div>
        </div>

        {/* Main Grid: Gallery & Details on Left, Enquiry Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Main Interactive Photo Display */}
            <div className="bg-white p-4 rounded-sm border border-cream-300 shadow-sm space-y-4">
              <div
                onClick={() => setLightboxOpen(true)}
                className="relative aspect-[16/10] rounded overflow-hidden bg-charcoal-900 cursor-pointer img-zoom-container group border border-cream-200"
              >
                <SafeImage
                  src={mainImage}
                  alt={title}
                  className="w-full h-full object-cover"
                  fallbackSrc="/images/placeholder-luxury.svg"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <span className="px-4 py-2 bg-emerald-950/90 text-gold-300 text-xs font-semibold rounded backdrop-blur-sm border border-gold-500/40">
                    Click to Open Fullscreen Gallery
                  </span>
                </div>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 pt-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative aspect-[16/10] rounded overflow-hidden border-2 transition-all ${
                        activeImageIdx === idx
                          ? 'border-gold-500 ring-2 ring-gold-500/40 scale-[0.98]'
                          : 'border-cream-300 hover:border-gold-400 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        fallbackSrc="/images/placeholder-luxury.svg"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="bg-white p-6 sm:p-8 rounded-sm border border-cream-300 shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-bold text-emerald-950">
                Architectural Layout & Design
              </h2>
              <div className="h-0.5 w-12 bg-gold-600 my-2" />
              <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed whitespace-pre-line">
                {description || 'A thoughtfully presented property by ZamunG Kor Real Estate & Builders.'}
              </p>
            </div>

            {/* Features & Amenities List */}
            {features.length > 0 && (
              <div className="bg-white p-6 sm:p-8 rounded-sm border border-cream-300 shadow-sm space-y-4">
                <h2 className="font-serif text-xl font-bold text-emerald-950">
                  Key Specifications & Amenities
                </h2>
                <div className="h-0.5 w-12 bg-gold-600 my-2" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded bg-cream-50/80 border border-cream-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span className="text-xs text-charcoal-800 font-medium leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-charcoal-500 italic pt-2">
                  * Features listed are demonstration specifications and subject to confirmation by project management.
                </p>
              </div>
            )}

            {/* Concept Floor Plan Section */}
            <div className="bg-white p-6 sm:p-8 rounded-sm border border-cream-300 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-xl font-bold text-emerald-950 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gold-600" />
                  <span>Floor Plan Concept</span>
                </h2>
                <span className="text-[10px] font-semibold text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 uppercase">
                  Demonstration Only
                </span>
              </div>
              <div className="h-0.5 w-12 bg-gold-600 my-2" />

              <div className="p-8 bg-cream-100 rounded border border-cream-300 text-center flex flex-col items-center justify-center">
                <Maximize2 className="w-10 h-10 text-gold-700 mb-2" />
                <h4 className="font-serif text-base font-bold text-emerald-950">
                  Concept Floor Plan — For Demonstration Only
                </h4>
                <p className="text-xs text-charcoal-600 max-w-md mt-1 mb-4">
                  Official architectural floor plans with exact metric measurements, structural pillar alignments, and plumbing shafts will be provided directly upon enquiry.
                </p>
                <div className="text-xs text-emerald-900 font-medium bg-white px-4 py-2 rounded border border-cream-300">
                  Estimated Unit Dimension: {area || 'To be confirmed'}
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Policy Action */}
            <div className="bg-emerald-950 p-6 rounded-sm text-cream-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h4 className="font-serif text-base font-bold text-white mb-1">
                  Prefer Direct Mobile Contact?
                </h4>
                <p className="text-xs text-cream-300/80">
                  Review direct WhatsApp contact protocol for this demo unit.
                </p>
              </div>
              <WhatsAppButton unitTitle={title} />
            </div>
          </div>

          {/* Right Column (5 cols) — Pre-filled Enquiry Form */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <EnquiryForm
              defaultApartmentType={type}
              apartmentId={apartment.id || apartment._id}
              apartmentTitle={title}
            />

            <div className="bg-amber-50 border border-amber-300/80 rounded-sm p-4 text-xs text-amber-950 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Demo Unit Notice:</strong> Submitting this enquiry logs a demonstration lead in the MERN portfolio admin pipeline. No binding commercial contract is created.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <DisclaimerBanner variant="inline" />
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={images}
        currentIndex={activeImageIdx}
        title={title}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setActiveImageIdx((prev) => (prev + 1) % images.length)}
        onPrev={() => setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length)}
      />
    </div>
  );
};
