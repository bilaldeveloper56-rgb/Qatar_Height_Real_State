import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ShieldCheck, MapPin, Compass, Users, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { SafeImage } from '../components/common/SafeImage';

export const About = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* Hero Banner */}
      <section className="relative py-20 bg-emerald-950 text-cream-100 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-400 block mb-2">
            Real Estate Agency
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            About ZamunG Kor Real Estate & Builders
          </h1>
          <p className="text-sm sm:text-base text-cream-200/80 max-w-2xl mx-auto">
            Your trusted property partner serving Peshawar and Khyber Pakhtunkhwa.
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
                Concept Demonstration Note
              </strong>
              This is a concept demonstration. Business information shown here is illustrative and should be verified with ZamunG Kor before publication.
            </div>
          </div>

          {/* 1. Agency Introduction */}
          <div className="bg-white p-8 sm:p-10 rounded-sm border border-cream-300 shadow-sm space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 block">
              Section 01
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
              Agency Introduction
            </h2>
            <div className="h-0.5 w-12 bg-gold-600 my-3" />
            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              ZamunG Kor Real Estate & Builders is a premier real estate agency based in Peshawar, providing comprehensive property services across KPK. Our team is dedicated to helping clients find modern, high-standard residential and commercial properties that meet their needs.
            </p>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              To be confirmed by ZamunG Kor: specific agency details, years in business, and staff size.
            </p>
          </div>

          {/* 2. Service Philosophy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="bg-white p-8 rounded-sm border border-cream-300 shadow-sm space-y-4 h-full flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 block">
                  Section 02
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-emerald-950">
                  Client-First Experience
                </h3>
                <div className="h-0.5 w-12 bg-gold-600 my-3" />
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed mb-4">
                  We focus on understanding client requirements to deliver optimal real estate solutions.
                </p>
                <ul className="space-y-2.5 text-xs text-charcoal-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>Transparent property listings</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>Guided site visits</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>Secure transaction support</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-cream-200">
                <span className="text-[11px] text-charcoal-500 italic">
                  * Services subject to verification by ZamunG Kor.
                </span>
              </div>
            </div>

            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-cream-300 shadow-md">
              <SafeImage
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop"
                alt="ZamunG Kor Real Estate Concept"
                className="w-full h-full object-cover"
                fallbackSrc="/images/interior-concept.svg"
              />
            </div>
          </div>

          {/* 3. Coverage Areas */}
          <div className="bg-white p-8 sm:p-10 rounded-sm border border-cream-300 shadow-sm space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 block">
              Section 03
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
              Coverage Across Peshawar
            </h2>
            <div className="h-0.5 w-12 bg-gold-600 my-3" />
            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              We serve well-regarded neighborhoods across Peshawar and KPK. Our coverage includes prime residential corridors and commercial hubs, ensuring clients have access to the best properties available.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-cream-100 rounded border border-cream-200 text-center">
                <MapPin className="w-5 h-5 text-gold-700 mx-auto mb-2" />
                <span className="text-xs font-semibold text-emerald-950 block">Prime Areas</span>
                <span className="text-[11px] text-charcoal-500">Established Locales</span>
              </div>
              <div className="p-4 bg-cream-100 rounded border border-cream-200 text-center">
                <Compass className="w-5 h-5 text-gold-700 mx-auto mb-2" />
                <span className="text-xs font-semibold text-emerald-950 block">Connectivity</span>
                <span className="text-[11px] text-charcoal-500">Main Transit Arteries</span>
              </div>
              <div className="p-4 bg-cream-100 rounded border border-cream-200 text-center">
                <Users className="w-5 h-5 text-gold-700 mx-auto mb-2" />
                <span className="text-xs font-semibold text-emerald-950 block">Client Support</span>
                <span className="text-[11px] text-charcoal-500">Dedicated Service</span>
              </div>
            </div>
          </div>

          {/* CTA Box */}
          <div className="bg-emerald-950 text-cream-100 p-8 rounded-sm text-center space-y-4">
            <h3 className="font-serif text-2xl font-bold text-white">
              Ready to Find Your Next Property?
            </h3>
            <p className="text-xs sm:text-sm text-cream-300/80 max-w-xl mx-auto">
              Browse our demonstration listings or submit an enquiry to connect with ZamunG Kor.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button to="/properties" variant="gold" size="md">
                Browse Properties
              </Button>
              <Button to="/contact" variant="outlineGold" size="md">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
