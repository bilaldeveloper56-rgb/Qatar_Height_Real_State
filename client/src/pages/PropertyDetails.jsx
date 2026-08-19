import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Bed, Bath, Layers, Maximize2, 
  CheckCircle2, Heart, FileText, Info
} from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import { SafeImage } from '../components/common/SafeImage';
import { LightboxModal } from '../components/common/LightboxModal';
import { EnquiryForm } from '../components/enquiry/EnquiryForm';

export const PropertyDetails = () => {
  const { id } = useParams();
  const { apartments, agents, toggleFavorite, isFavorite, loading } = useProperties();
  
  const [property, setProperty] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!loading && apartments) {
      const found = apartments.find(a => a._id === id || a.id === id || a.slug === id);
      setProperty(found || null);
    }
    window.scrollTo(0, 0);
  }, [id, apartments, loading]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FAF8F5]">
        <div className="w-10 h-10 border-4 border-gold-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-charcoal-700 font-medium">Loading property details...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-[#FAF8F5]">
        <div className="max-w-md bg-white p-8 rounded border border-cream-300 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-emerald-950 mb-2">Property Not Found</h2>
          <p className="text-xs text-charcoal-600 mb-6">
            The requested property record is unavailable or has been removed from the demo listing dataset.
          </p>
          <Link to="/properties" className="inline-flex items-center gap-2 bg-emerald-950 text-white px-4 py-2 rounded text-sm hover:bg-emerald-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const {
    title,
    purpose = 'Buy',
    propertyType,
    type,
    bedrooms,
    bathrooms,
    area,
    floor,
    status,
    images = [],
    features = [],
    description,
    priceNote,
    location
  } = property;

  const displayType = propertyType || type || 'Property';
  const mainImage = images[activeImageIdx] || images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200';
  const favorite = isFavorite(id);
  const demoAgent = agents && agents.length > 0 ? agents[0] : null;

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-16">
      {/* Demo Notice Banner */}
      <div className="bg-emerald-950 text-gold-500 text-xs sm:text-sm text-center py-2 px-4 border-b border-gold-600/30">
        This is a demonstration property listing. All details including price, availability, and specifications must be verified with ZamunG Kor before any decisions are made.
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/properties"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 hover:text-gold-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Properties</span>
          </Link>
          <span className="text-[10px] font-semibold text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 uppercase">
            Demo Listing
          </span>
        </div>

        {/* Top Header & Specs Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-sm border border-cream-300 shadow-sm mb-8 relative">
          <button 
            onClick={() => toggleFavorite(id)}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-cream-100 transition-colors"
            title="Toggle Favorite"
          >
            <Heart className={`w-6 h-6 ${favorite ? 'fill-emerald-950 text-emerald-950' : 'text-charcoal-400'}`} />
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-cream-200">
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-white bg-emerald-950 px-2.5 py-0.5 rounded">
                  For {purpose}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 bg-gold-500/10 px-2.5 py-0.5 rounded border border-gold-500/20">
                  {displayType}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-700 bg-cream-200 px-2.5 py-0.5 rounded border border-cream-300">
                  {status}
                </span>
                <span className="text-xs text-charcoal-500 flex items-center gap-1 ml-2">
                  <MapPin className="w-3.5 h-3.5 text-gold-600" />
                  {location?.area || 'Area'}, {location?.city || 'City'}
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-emerald-950">
                {title} <span className="text-sm font-sans font-normal text-charcoal-400 align-middle">(Demo)</span>
              </h1>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
              <div className="text-sm font-semibold text-emerald-950 bg-gold-500/10 px-4 py-2 rounded border border-gold-500/20">
                {priceNote || 'Price: Contact for current information'}
              </div>
            </div>
          </div>

          {/* Quick Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            <div className="p-4 bg-cream-50 rounded border border-cream-200 text-center">
              <Bed className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-base font-serif font-bold text-emerald-950 block">
                {bedrooms === 0 || bedrooms === 'Studio' ? 'Studio' : `${bedrooms || '-'} Bedroom${bedrooms > 1 ? 's' : ''}`}
              </span>
              <span className="text-[11px] text-charcoal-500">Bedrooms</span>
            </div>

            <div className="p-4 bg-cream-50 rounded border border-cream-200 text-center">
              <Bath className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-base font-serif font-bold text-emerald-950 block">
                {bathrooms || '-'} Bathroom{bathrooms > 1 ? 's' : ''}
              </span>
              <span className="text-[11px] text-charcoal-500">Bathrooms</span>
            </div>

            <div className="p-4 bg-cream-50 rounded border border-cream-200 text-center">
              <Layers className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-base font-serif font-bold text-emerald-950 block">
                {floor ? `Floor ${floor}` : 'Ground / Multiple'}
              </span>
              <span className="text-[11px] text-charcoal-500">Level</span>
            </div>

            <div className="p-4 bg-cream-50 rounded border border-cream-200 text-center">
              <Maximize2 className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-base font-serif font-bold text-emerald-950 block truncate">
                {area || 'To be confirmed'}
              </span>
              <span className="text-[11px] text-charcoal-500">Area</span>
            </div>
          </div>
        </div>

        {/* Main Grid: Gallery & Details on Left, Enquiry Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Interactive Photo Display */}
            <div className="bg-white p-4 rounded-sm border border-cream-300 shadow-sm space-y-4">
              <div
                onClick={() => setLightboxOpen(true)}
                className="relative aspect-[16/10] rounded overflow-hidden bg-charcoal-900 cursor-pointer group border border-cream-200"
              >
                <SafeImage
                  src={mainImage}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 pt-1">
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
              <h2 className="font-serif text-xl font-bold text-emerald-950">Property Description</h2>
              <div className="h-0.5 w-12 bg-gold-600 my-2" />
              <p className="text-sm text-charcoal-700 leading-relaxed whitespace-pre-line">
                {description || 'No description available for this demonstration property. Please contact our team for full details.'}
              </p>
            </div>

            {/* Features & Amenities List */}
            {features && features.length > 0 && (
              <div className="bg-white p-6 sm:p-8 rounded-sm border border-cream-300 shadow-sm space-y-4">
                <h2 className="font-serif text-xl font-bold text-emerald-950">Features & Amenities</h2>
                <div className="h-0.5 w-12 bg-gold-600 my-2" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded bg-cream-50/80 border border-cream-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-charcoal-800 font-medium leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
          </div>

          {/* Right Column (4 cols) — Agent & Enquiry Form */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Demo Agent Card */}
            <div className="bg-white rounded-sm border border-cream-300 shadow-sm overflow-hidden">
              <div className="bg-emerald-950 px-6 py-4">
                <h3 className="text-white font-serif font-bold">Contact Agent</h3>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gold-500 shrink-0">
                    <SafeImage 
                      src={demoAgent?.image || '/images/demo-agent.jpg'} 
                      alt={demoAgent?.name || 'Demo Agent'}
                      className="w-full h-full object-cover"
                      fallbackSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950">{demoAgent?.name || 'Demo Agent — Contact details to be confirmed by ZamunG Kor.'}</h4>
                    <p className="text-xs text-charcoal-500">{demoAgent?.title || 'Property Consultant (Demo)'}</p>
                  </div>
                </div>
                <div className="text-xs text-charcoal-600 space-y-1 mb-4">
                  <p><strong>Phone:</strong> {demoAgent?.phone || 'To be confirmed'}</p>
                  <p><strong>Email:</strong> {demoAgent?.email || 'To be confirmed'}</p>
                </div>
              </div>
            </div>

            {/* Pre-filled Enquiry Form */}
            <div className="sticky top-24 space-y-6">
              <EnquiryForm
                defaultApartmentType={displayType}
                apartmentId={property._id || property.id}
                apartmentTitle={title}
              />

              <div className="bg-amber-50 border border-amber-300/80 rounded-sm p-4 text-xs text-amber-950 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Demo Unit Notice:</strong> Submitting this enquiry logs a demonstration lead in the system. No binding commercial contract is created.
                </p>
              </div>
            </div>

          </div>
        </div>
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
