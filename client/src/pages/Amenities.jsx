import React, { useState, useEffect } from 'react';
import { Car, ArrowUpCircle, ShieldCheck, Dumbbell, HeartHandshake, Users, AlertCircle } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { SafeImage } from '../components/common/SafeImage';
import { api } from '../services/api';
import { fallbackAmenities } from '../data/demoData';
import { useProperties } from '../context/PropertyContext';

export const Amenities = () => {
  const { services } = useProperties();
  const [amenities, setAmenities] = useState(fallbackAmenities);

  useEffect(() => {
    if (services && services.length > 0) {
      setAmenities(services);
      return;
    }
    const loadAmenities = async () => {
      try {
        const res = await api.getAmenities();
        if (res.success && res.data) {
          setAmenities(res.data);
        }
      } catch (err) {
        console.warn('API getAmenities failed:', err.message);
      }
    };
    loadAmenities();
  }, [services]);

  const iconMap = {
    Car: Car,
    ArrowUpCircle: ArrowUpCircle,
    ShieldCheck: ShieldCheck,
    Dumbbell: Dumbbell,
    HeartHandshake: HeartHandshake,
    Users: Users
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* Header Banner */}
      <section className="py-16 bg-emerald-950 text-cream-100 border-b border-emerald-900 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-400 block mb-2">
            Real Estate Solutions
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Agency Services (Demo)
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 max-w-2xl mx-auto leading-relaxed">
            Thoughtfully curated property services designed to provide you with the best real estate experience.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Prominent Verification Notice */}
          <div className="bg-amber-50 border border-amber-300 rounded-sm p-5 text-xs text-amber-950 flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-semibold block text-amber-900 mb-1">
                Service Demonstration Notice
              </strong>
              Services shown are for demonstration and should be verified with ZamunG Kor management before publication.
            </div>
          </div>

          {/* Amenities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((item) => {
              const Icon = iconMap[item.icon] || ShieldCheck;
              return (
                <div
                  key={item.id || item._id}
                  className="bg-white rounded-sm border border-cream-300 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-luxury hover:border-gold-500/40 transition-all"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-100 img-zoom-container">
                    <SafeImage
                      src={item.image}
                      alt={item.name || item.title}
                      className="w-full h-full object-cover"
                      fallbackSrc="/images/placeholder-luxury.svg"
                    />
                    <div className="absolute top-3 right-3 bg-emerald-950/90 text-gold-300 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded backdrop-blur-sm border border-gold-500/30">
                      Demo Concept
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded bg-emerald-900/10 border border-emerald-900/20 text-emerald-900 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>

                      <h3 className="font-serif text-lg font-bold text-emerald-950 mb-2">
                        {item.name || item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-cream-200 text-[11px] text-amber-900 font-medium">
                      <span>{item.verificationStatus || 'Demo / Subject to Verification'}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Banner */}
          <div className="bg-emerald-950 text-cream-100 p-8 sm:p-10 rounded-sm text-center space-y-4">
            <h3 className="font-serif text-2xl font-bold text-white">
              Have Specific Real Estate Questions?
            </h3>
            <p className="text-xs sm:text-sm text-cream-300/80 max-w-xl mx-auto">
              Our project team can provide detailed information on properties, market trends, and real estate services.
            </p>
            <div className="pt-2">
              <Button to="/contact" variant="gold" size="md">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
