import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ShieldCheck, MapPin, Compass, Users, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

export const About = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* Hero Banner */}
      <section className="relative py-20 bg-emerald-950 text-cream-100 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-400 block mb-2">
            Residential Concept
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            About Qatar Heights
          </h1>
          <p className="text-sm sm:text-base text-cream-200/80 max-w-2xl mx-auto">
            A contemporary apartment residential vision conceptualized for Danish Abad, Peshawar, Pakistan.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Prominent Verification Notice */}
          <div className="bg-amber-50 border border-amber-300 rounded-sm p-5 text-xs text-amber-950 flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-semibold block text-amber-900 mb-1">
                Developer Demonstration & Presentation Note
              </strong>
              Project information shown in this demo is conceptual and should be replaced with information officially supplied and approved by Qatar Heights management upon project onboarding.
            </div>
          </div>

          {/* 1. Project Introduction */}
          <div className="bg-white p-8 sm:p-10 rounded-sm border border-cream-300 shadow-sm space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 block">
              Section 01
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
              Project Introduction
            </h2>
            <div className="h-0.5 w-12 bg-gold-600 my-3" />
            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              Qatar Heights is an apartment project concept in Danish Abad, Peshawar, envisioned to provide modern, high-standard urban living. Designed with clean architectural lines and purposeful space utilization, the building accommodates modern family lifestyles with convenience and structural integrity.
            </p>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              The project is positioned to meet the growing demand for secure, low-maintenance vertical living within one of Peshawar's established residential corridors.
            </p>
          </div>

          {/* 2. Residential Concept & Design Philosophy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="bg-white p-8 rounded-sm border border-cream-300 shadow-sm space-y-4 h-full flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 block">
                  Section 02
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-emerald-950">
                  Residential Experience
                </h3>
                <div className="h-0.5 w-12 bg-gold-600 my-3" />
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed mb-4">
                  Each residential layout is conceptualized with attention to natural ventilation, ambient daylight, and functional room ergonomics.
                </p>
                <ul className="space-y-2.5 text-xs text-charcoal-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>Acoustic and thermal double-glazed window provisions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>Dedicated elevator lobbies with emergency lighting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>Standby power backup infrastructure planning</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-cream-200">
                <span className="text-[11px] text-charcoal-500 italic">
                  * Specifications subject to final architectural blueprints.
                </span>
              </div>
            </div>

            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-cream-300 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop"
                alt="Qatar Heights Bedroom Suite Concept"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 3. Location Context */}
          <div className="bg-white p-8 sm:p-10 rounded-sm border border-cream-300 shadow-sm space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 block">
              Section 03
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
              Strategic Danish Abad Location
            </h2>
            <div className="h-0.5 w-12 bg-gold-600 my-3" />
            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              Danish Abad is a well-regarded neighborhood in Peshawar situated along the University Road corridor. The location provides convenient connectivity to key educational landmarks including the University of Peshawar, Islamia College, and nearby commercial markets in University Town and Hayatabad.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-cream-100 rounded border border-cream-200 text-center">
                <MapPin className="w-5 h-5 text-gold-700 mx-auto mb-2" />
                <span className="text-xs font-semibold text-emerald-950 block">Danish Abad</span>
                <span className="text-[11px] text-charcoal-500">Established Locale</span>
              </div>
              <div className="p-4 bg-cream-100 rounded border border-cream-200 text-center">
                <Compass className="w-5 h-5 text-gold-700 mx-auto mb-2" />
                <span className="text-xs font-semibold text-emerald-950 block">University Road</span>
                <span className="text-[11px] text-charcoal-500">Main Transit Artery</span>
              </div>
              <div className="p-4 bg-cream-100 rounded border border-cream-200 text-center">
                <Users className="w-5 h-5 text-gold-700 mx-auto mb-2" />
                <span className="text-xs font-semibold text-emerald-950 block">Family Oriented</span>
                <span className="text-[11px] text-charcoal-500">Civic Environment</span>
              </div>
            </div>
          </div>

          {/* CTA Box */}
          <div className="bg-emerald-950 text-cream-100 p-8 rounded-sm text-center space-y-4">
            <h3 className="font-serif text-2xl font-bold text-white">
              Ready to Explore Planned Units?
            </h3>
            <p className="text-xs sm:text-sm text-cream-300/80 max-w-xl mx-auto">
              Browse our demonstration listings or submit an enquiry to receive updates when official project details are published.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button to="/apartments" variant="gold" size="md">
                Browse Apartments
              </Button>
              <Button to="/contact" variant="outlineGold" size="md">
                Contact for Information
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
