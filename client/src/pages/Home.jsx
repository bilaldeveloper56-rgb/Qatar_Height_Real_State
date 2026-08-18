import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  MapPin,
  ArrowRight,
  Shield,
  Car,
  ArrowUpCircle,
  Dumbbell,
  HeartHandshake,
  Users,
  Compass,
  FileCheck2,
  PhoneCall,
  Sparkles,
  Layers
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { PropertyCard } from '../components/property/PropertyCard';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { LightboxModal } from '../components/common/LightboxModal';
import { useProperties } from '../context/PropertyContext';
import { fallbackGallery } from '../data/demoData';

export const Home = () => {
  const { apartments, isLoading } = useProperties();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const previewApartments = apartments.slice(0, 4);
  const previewGallery = fallbackGallery.slice(0, 6);

  const amenitiesPreview = [
    {
      title: 'Covered Parking',
      desc: 'Dedicated vehicular parking spaces for residents and guest drop-offs.',
      icon: Car,
      image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'High-Speed Elevators',
      desc: 'Modern passenger elevators with standby emergency power provisions.',
      icon: ArrowUpCircle,
      image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: '24/7 Security & CCTV',
      desc: 'Round-the-clock physical security coverage and monitoring.',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Fitness Wellness Zone',
      desc: 'Dedicated resident exercise area for health and fitness routines.',
      icon: Dumbbell,
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Dedicated Prayer Area',
      desc: 'A calm, dedicated resident prayer facility on-site.',
      icon: HeartHandshake,
      image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Community Rooftop Space',
      desc: 'Landscaped rooftop area for open-air resident relaxation.',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const handleOpenLightbox = (index) => {
    setActivePhotoIdx(index);
    setLightboxOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-emerald-950 overflow-hidden text-cream-100">
        {/* Background Image with Opacity & Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop"
            alt="Qatar Heights Architectural Concept"
            className="w-full h-full object-cover opacity-35 scale-105 transform motion-safe:animate-pulse transition-opacity duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/70 to-emerald-950/80" />
          <div className="absolute inset-0 bg-subtle-pattern opacity-40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-md shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-gold-400" />
            <span>Danish Abad • Peshawar</span>
          </div>

          {/* Main Headings */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white uppercase leading-tight mb-4 drop-shadow-md">
            Qatar Heights
          </h1>

          <p className="font-serif text-xl sm:text-3xl text-gold-300 font-normal italic tracking-normal mb-6 max-w-3xl">
            A Modern Address for Better Living
          </p>

          <p className="text-sm sm:text-lg text-cream-200/90 font-light max-w-2xl leading-relaxed mb-10">
            Discover thoughtfully presented apartment living in Danish Abad, Peshawar. Explore architectural layouts, planned amenities, and verified project details.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button
              to="/apartments"
              variant="gold"
              size="lg"
              className="w-full sm:w-auto"
              icon={ArrowRight}
              iconPosition="right"
            >
              Explore Apartments
            </Button>
            <Button
              to="/contact"
              variant="outlineGold"
              size="lg"
              className="w-full sm:w-auto"
              icon={PhoneCall}
              iconPosition="left"
            >
              Request Information
            </Button>
          </div>

          {/* Transparent Demo Indicator Banner */}
          <div className="mt-14 pt-6 border-t border-emerald-800/60 max-w-xl text-xs text-cream-300/70 font-light flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-gold-400 shrink-0" />
            <span>Concept Sales Demo • Real Estate MERN Stack Architecture</span>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-20 bg-cream-100 border-b border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold tracking-widest uppercase text-gold-700 bg-gold-500/10 px-3 py-1 rounded-full inline-block">
                Project Overview
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-emerald-950 leading-tight">
                Discover Qatar Heights
              </h2>

              <p className="text-charcoal-700 text-sm sm:text-base leading-relaxed">
                Qatar Heights is an apartment project concept in Danish Abad, Peshawar, conceptualized to deliver a modern, comfortable, and well-connected residential environment.
              </p>

              <p className="text-charcoal-600 text-sm leading-relaxed">
                This website is designed to help prospective residents explore apartments, amenities, and project information in a transparent, structured format before official booking phases commence.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded bg-white border border-cream-300 shadow-sm">
                  <span className="block text-2xl font-serif font-bold text-emerald-900 mb-1">
                    Studio - 3 BHK
                  </span>
                  <span className="text-xs text-charcoal-500">Planned Residential Layouts</span>
                </div>

                <div className="p-4 rounded bg-white border border-cream-300 shadow-sm">
                  <span className="block text-2xl font-serif font-bold text-emerald-900 mb-1">
                    Danish Abad
                  </span>
                  <span className="text-xs text-charcoal-500">Prime Peshawar Corridor</span>
                </div>
              </div>

              <div className="pt-2">
                <Button to="/about" variant="primary" size="md" icon={ArrowRight} iconPosition="right">
                  Explore More About Project
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-cream-300 shadow-luxury">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
                  alt="Qatar Heights Interior Living Lounge Concept"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Float card */}
              <div className="absolute -bottom-6 -left-6 hidden sm:block bg-emerald-950 text-cream-100 p-5 rounded-sm shadow-xl border border-emerald-800 max-w-xs">
                <span className="text-[10px] tracking-widest uppercase text-gold-400 font-bold block mb-1">
                  Living Concept
                </span>
                <p className="text-xs text-cream-200 leading-snug">
                  Designed for modern families seeking tranquility and city accessibility in Danish Abad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. APARTMENT TYPES PREVIEW */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Residential Living"
            title="Apartment Types"
            subtitle="Explore our thoughtfully designed demo unit categories ranging from compact executive studios to spacious family residences."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {previewApartments.map((apartment) => (
              <PropertyCard key={apartment.id || apartment._id} apartment={apartment} />
            ))}
          </div>

          <div className="text-center">
            <Button to="/apartments" variant="outline" size="lg" icon={ArrowRight} iconPosition="right">
              View All Apartment Listings
            </Button>
          </div>
        </div>
      </section>

      {/* 4. AMENITIES SHOWCASE */}
      <section className="py-20 bg-emerald-950 text-cream-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Resident Convenience"
            title="Planned Amenities & Facilities"
            subtitle="Conceptualized facilities tailored to provide safety, physical wellness, and everyday peace of mind."
            dark={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {amenitiesPreview.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group bg-emerald-900/40 border border-emerald-800/60 rounded-sm p-6 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="font-serif text-lg font-bold text-cream-100 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-cream-300/80 leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  </div>

                  <span className="text-[10px] text-gold-400/80 font-medium tracking-wide uppercase">
                    Demo Feature • Subject to Verification
                  </span>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Button to="/amenities" variant="gold" size="md">
              View Full Amenities Specifications
            </Button>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE QATAR HEIGHTS */}
      <section className="py-20 bg-white border-y border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Project Advantages"
            title="Why Consider Qatar Heights?"
            subtitle="Clear, honest, and benefit-oriented principles designed for transparent resident communication."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-sm bg-cream-100/60 border border-cream-300 flex flex-col">
              <div className="w-10 h-10 rounded bg-emerald-900 text-gold-400 flex items-center justify-center font-serif font-bold text-lg mb-4">
                1
              </div>
              <h3 className="font-serif text-lg font-bold text-emerald-950 mb-2">
                Convenient Location
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Situated in Danish Abad with straightforward connectivity to Peshawar's central University Road and main transportation corridors.
              </p>
            </div>

            <div className="p-6 rounded-sm bg-cream-100/60 border border-cream-300 flex flex-col">
              <div className="w-10 h-10 rounded bg-emerald-900 text-gold-400 flex items-center justify-center font-serif font-bold text-lg mb-4">
                2
              </div>
              <h3 className="font-serif text-lg font-bold text-emerald-950 mb-2">
                Apartment-Focused Living
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Dedicated residential development designed to prioritize resident privacy, optimized floor layouts, and low maintenance overhead.
              </p>
            </div>

            <div className="p-6 rounded-sm bg-cream-100/60 border border-cream-300 flex flex-col">
              <div className="w-10 h-10 rounded bg-emerald-900 text-gold-400 flex items-center justify-center font-serif font-bold text-lg mb-4">
                3
              </div>
              <h3 className="font-serif text-lg font-bold text-emerald-950 mb-2">
                Accessible Project Information
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Direct enquiry pipelines allow prospective buyers to explore verified unit layouts and request current updates directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GALLERY PREVIEW */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Visual Representation"
            title="Curated Visual Gallery"
            subtitle="Concept architectural renderings and interior photography representing the Qatar Heights aesthetic."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {previewGallery.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => handleOpenLightbox(idx)}
                className="group relative aspect-[4/3] rounded-sm overflow-hidden bg-charcoal-900 cursor-pointer img-zoom-container border border-cream-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                  <span className="text-[10px] tracking-wider uppercase text-gold-400 font-semibold">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-medium text-cream-100">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button to="/gallery" variant="outline" size="md">
              View Complete Visual Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* 7. LOCATION PREVIEW */}
      <section className="py-20 bg-white border-t border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold tracking-widest uppercase text-gold-700 bg-gold-500/10 px-3 py-1 rounded-full inline-block">
                Neighborhood Setting
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
                Danish Abad, Peshawar
              </h2>

              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Danish Abad represents an established urban corridor adjacent to University Town, Peshawar. The area provides convenient access to educational campuses, medical institutions, and commercial districts.
              </p>

              <div className="p-4 bg-cream-100 rounded border border-cream-300 text-xs text-charcoal-700 space-y-1.5">
                <span className="font-semibold block text-emerald-950">Area Highlights:</span>
                <p>• Proximity to University Road & Ring Road transit links</p>
                <p>• Access to Peshawar educational and healthcare hubs</p>
                <p>• Established residential ambiance with civic infrastructure</p>
              </div>

              <div className="pt-2">
                <Button to="/location" variant="primary" size="md" icon={Compass}>
                  Explore Location Details
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {/* Map Placeholder Container */}
              <div className="aspect-[16/10] rounded-sm overflow-hidden border border-cream-300 shadow-md bg-cream-200 relative flex flex-col items-center justify-center p-6 text-center">
                <MapPin className="w-12 h-12 text-gold-600 mb-3 animate-bounce" />
                <h3 className="font-serif text-xl font-bold text-emerald-950 mb-1">
                  Danish Abad, Peshawar
                </h3>
                <p className="text-xs text-charcoal-600 max-w-sm mb-4">
                  Map representation for general area orientation. Exact project coordinates subject to official developer verification.
                </p>
                <span className="text-[11px] font-semibold text-amber-900 bg-amber-100 px-3 py-1 rounded border border-amber-300">
                  Map Location — To Be Confirmed
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className="py-20 bg-emerald-950 text-cream-100 relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-400 block mb-3">
            Begin Your Journey
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Interested in an Apartment?
          </h2>

          <p className="text-sm sm:text-base text-cream-200/90 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Connect with us today to receive demonstration brochures, floor layout sheets, or to be notified when official booking phases open.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/contact" variant="gold" size="lg" icon={PhoneCall}>
              Request Information
            </Button>
            <Button to="/apartments" variant="outlineGold" size="lg">
              Browse Demo Units
            </Button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={previewGallery}
        currentIndex={activePhotoIdx}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setActivePhotoIdx((prev) => (prev + 1) % previewGallery.length)}
        onPrev={() => setActivePhotoIdx((prev) => (prev - 1 + previewGallery.length) % previewGallery.length)}
      />
    </div>
  );
};
