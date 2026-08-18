import React from 'react';
import { MapPin, Navigation, Compass, Building, GraduationCap, Stethoscope, Car, AlertCircle } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

export const Location = () => {
  const nearbyContext = [
    {
      title: 'University Road Corridor',
      desc: 'Central commercial and transportation thoroughfare connecting central Peshawar to western suburban districts.',
      icon: Navigation
    },
    {
      title: 'Educational Institutions Hub',
      desc: 'General proximity to prominent educational landmarks including University of Peshawar and Islamia College.',
      icon: GraduationCap
    },
    {
      title: 'Healthcare Facilities',
      desc: 'Access to premier medical centers located across University Town and Hayatabad corridors.',
      icon: Stethoscope
    },
    {
      title: 'Peshawar Ring Road Access',
      desc: 'Direct vehicular access facilitating bypass transit to Motorway M-1 and northern routes.',
      icon: Car
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* Header Banner */}
      <section className="py-16 bg-emerald-950 text-cream-100 border-b border-emerald-900 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-400 block mb-2">
            Peshawar, Khyber Pakhtunkhwa
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Find Qatar Heights
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 max-w-2xl mx-auto leading-relaxed">
            Situated in Danish Abad, Peshawar. Exploring the surrounding urban setting, arterial roads, and residential neighborhood benefits.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Map and Orientation Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Info (5 cols) */}
            <div className="lg:col-span-5 bg-white p-8 rounded-sm border border-cream-300 shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-semibold tracking-wider uppercase text-gold-700 block mb-1">
                  Project Address
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950 mb-3">
                  Danish Abad, Peshawar
                </h2>
                <div className="h-0.5 w-12 bg-gold-600 my-2" />
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed mb-4">
                  Danish Abad is a well-known residential area situated adjacent to University Town in Peshawar. It offers a balanced neighborhood environment with convenient proximity to daily necessities.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 p-3 rounded bg-cream-50 border border-cream-200 text-xs">
                    <MapPin className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-950 block">Address Location:</strong>
                      <span className="text-charcoal-600">Danish Abad, Peshawar, Khyber Pakhtunkhwa, Pakistan</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded bg-cream-50 border border-cream-200 text-xs">
                    <Compass className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-950 block">Arterial Access:</strong>
                      <span className="text-charcoal-600">University Road & Peshawar Ring Road corridors</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-cream-200">
                <Button to="/contact" variant="primary" size="md" className="w-full">
                  Request Location & Site Visit Info
                </Button>
              </div>
            </div>

            {/* Right Map Placeholder Container (7 cols) */}
            <div className="lg:col-span-7 bg-white p-4 rounded-sm border border-cream-300 shadow-sm flex flex-col">
              <div className="relative flex-1 min-h-[350px] bg-cream-200/90 rounded border border-cream-300 overflow-hidden flex flex-col items-center justify-center p-8 text-center">
                {/* Visual Grid Graphic */}
                <div className="absolute inset-0 bg-subtle-pattern opacity-40" />

                <div className="relative z-10 max-w-md">
                  <div className="w-16 h-16 rounded-full bg-emerald-950 text-gold-400 flex items-center justify-center mx-auto mb-4 shadow-lg border border-gold-500/40 animate-pulse">
                    <MapPin className="w-8 h-8" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-emerald-950 mb-1">
                    Danish Abad • Peshawar
                  </h3>

                  <p className="text-xs text-charcoal-700 leading-relaxed mb-5">
                    Exact project location to be confirmed by management. Interactive GPS coordinates and site boundaries will be populated upon official onboarding.
                  </p>

                  <div className="inline-block px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
                    Map Location — To Be Confirmed
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Surrounding Area Context (No fabricated distances) */}
          <div className="bg-white p-8 sm:p-10 rounded-sm border border-cream-300 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-gold-700 block mb-1">
                Regional Orientation
              </span>
              <h3 className="font-serif text-2xl font-bold text-emerald-950">
                Surrounding Peshawar Context
              </h3>
              <p className="text-xs text-charcoal-600 mt-1">
                General geographic context of Danish Abad and neighboring urban districts in western Peshawar.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {nearbyContext.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-5 rounded bg-cream-50/80 border border-cream-200 flex flex-col justify-between">
                    <div>
                      <div className="w-9 h-9 rounded bg-emerald-900/10 text-emerald-900 flex items-center justify-center mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-serif text-sm font-bold text-emerald-950 mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-charcoal-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-cream-200">
                      <span className="text-[10px] text-charcoal-500 uppercase tracking-wide">
                        Area Corridor Context
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Compliance Disclaimer Footnote */}
          <DisclaimerBanner variant="inline" />
        </div>
      </section>
    </div>
  );
};
