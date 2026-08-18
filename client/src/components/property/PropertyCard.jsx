import React from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Maximize2, Layers, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Badge } from '../common/Badge';

export const PropertyCard = ({ apartment }) => {
  const {
    id,
    _id,
    title,
    type,
    bedrooms,
    bathrooms,
    area,
    floor,
    status,
    images = [],
    priceNote
  } = apartment;

  const aptId = id || _id;
  const mainImage = images[0] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop';

  const statusVariant = {
    Available: 'available',
    Reserved: 'reserved',
    Sold: 'sold'
  }[status] || 'neutral';

  return (
    <div className="luxury-card group flex flex-col h-full bg-white overflow-hidden rounded-sm border border-cream-300/80 hover:border-gold-500/50 transition-all duration-300">
      {/* Image & Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-100 img-zoom-container">
        <img
          src={mainImage}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          <Badge variant="demo" size="xs">
            Demo Listing
          </Badge>
          <Badge variant={statusVariant} size="xs">
            {status} (Demo)
          </Badge>
        </div>

        {/* Floor Overlay */}
        <div className="absolute bottom-3 left-3 bg-emerald-950/85 backdrop-blur-md text-cream-100 text-[11px] font-medium px-2.5 py-1 rounded border border-emerald-800/60 flex items-center gap-1.5 shadow-sm">
          <Layers className="w-3.5 h-3.5 text-gold-400" />
          <span>Floor {floor}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Unit Type & Title */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold tracking-wider uppercase text-gold-700 bg-gold-500/10 px-2 py-0.5 rounded">
              {type}
            </span>
            <span className="text-[11px] text-charcoal-500 font-normal">
              Danish Abad, Peshawar
            </span>
          </div>

          <h3 className="font-serif text-lg font-semibold text-emerald-950 group-hover:text-gold-700 transition-colors line-clamp-1 mb-3">
            {title}
          </h3>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-3 gap-2 py-3 my-2 border-y border-cream-200 text-xs text-charcoal-700">
            <div className="flex flex-col items-center justify-center p-2 rounded bg-cream-100/60 text-center">
              <span className="flex items-center gap-1 text-emerald-900 font-semibold mb-0.5">
                <Bed className="w-3.5 h-3.5 text-gold-600" />
                {bedrooms === 0 ? 'Studio' : `${bedrooms} Bed`}
              </span>
              <span className="text-[10px] text-charcoal-500">Bedrooms</span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 rounded bg-cream-100/60 text-center">
              <span className="flex items-center gap-1 text-emerald-900 font-semibold mb-0.5">
                <Bath className="w-3.5 h-3.5 text-gold-600" />
                {bathrooms} Bath
              </span>
              <span className="text-[10px] text-charcoal-500">Bathrooms</span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 rounded bg-cream-100/60 text-center">
              <span className="flex items-center gap-1 text-emerald-900 font-semibold mb-0.5">
                <Maximize2 className="w-3.5 h-3.5 text-gold-600" />
                TBC
              </span>
              <span className="text-[10px] text-charcoal-500">Area</span>
            </div>
          </div>

          <div className="text-[11px] text-charcoal-500 mt-2 flex items-center justify-between">
            <span>Area Spec:</span>
            <span className="italic text-charcoal-700">{area || 'To be confirmed'}</span>
          </div>
        </div>

        {/* Pricing Note & Action CTA */}
        <div className="mt-5 pt-4 border-t border-cream-200/80 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-medium">Pricing</span>
            <span className="text-xs font-semibold text-emerald-950">
              Contact for Info
            </span>
          </div>

          <Link
            to={`/apartments/${aptId}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-xs font-semibold text-emerald-900 hover:text-emerald-950 bg-gold-500/20 hover:bg-gold-500/30 border border-gold-500/40 transition-all group-hover:translate-x-0.5"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 text-gold-700" />
          </Link>
        </div>
      </div>
    </div>
  );
};
