import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, Clock, ShieldCheck, HelpCircle } from 'lucide-react';
import { EnquiryForm } from '../components/enquiry/EnquiryForm';
import { WhatsAppButton } from '../components/enquiry/WhatsAppButton';
import { SectionHeading } from '../components/common/SectionHeading';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

export const Contact = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* Header Banner */}
      <section className="py-16 bg-emerald-950 text-cream-100 border-b border-emerald-900 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-400 block mb-2">
            Connect With Us
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Contact ZamunG Kor Real Estate & Builders
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 max-w-2xl mx-auto leading-relaxed">
            Submit your enquiry below to connect with ZamunG Kor for property details and real estate services in Peshawar.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column (5 cols): Demo Contact Info & Project Advisories */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-sm border border-cream-300 shadow-sm space-y-6">
                <div>
                  <span className="text-xs font-semibold tracking-wider uppercase text-gold-700 block mb-1">
                    Agency Office
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-emerald-950">
                    ZamunG Kor Real Estate
                  </h3>
                  <p className="text-xs text-charcoal-600 mt-1">
                    Peshawar, Khyber Pakhtunkhwa
                  </p>
                </div>

                <div className="space-y-4 pt-2 text-xs">
                  <div className="flex items-start gap-3 p-3.5 rounded bg-cream-50 border border-cream-200">
                    <MapPin className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-950 block text-xs mb-0.5">Office Location:</strong>
                      <span className="text-charcoal-700">Contact information to be confirmed by ZamunG Kor.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded bg-cream-50 border border-cream-200">
                    <Mail className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-950 block text-xs mb-0.5">Contact Email:</strong>
                      <span className="text-charcoal-700">Contact information to be confirmed by ZamunG Kor.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded bg-cream-50 border border-cream-200">
                    <Phone className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-950 block text-xs mb-0.5">Phone Number:</strong>
                      <span className="text-charcoal-700">Contact information to be confirmed by ZamunG Kor.</span>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp Action Button */}
                <div className="pt-2 border-t border-cream-200">
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-600 block mb-2">
                    Instant Messaging Channel
                  </span>
                  <WhatsAppButton />
                </div>
              </div>

              {/* Demo Notice Box */}
              <div className="bg-emerald-950 text-cream-100 p-6 rounded-sm space-y-3">
                <div className="flex items-center gap-2 text-gold-400">
                  <ShieldCheck className="w-5 h-5" />
                  <h4 className="font-serif text-sm font-bold">
                    Demonstration Form
                  </h4>
                </div>
                <p className="text-xs text-cream-300/80 leading-relaxed">
                  This contact form is a demonstration. Submissions are stored in the demo system and are not monitored by ZamunG Kor.
                </p>
              </div>
            </div>

            {/* Right Column (7 cols): Main Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm defaultApartmentType="General Enquiry" />
            </div>
          </div>

          {/* Bottom Disclaimer */}
          <div className="mt-12">
            <DisclaimerBanner variant="inline" />
          </div>
        </div>
      </section>
    </div>
  );
};
