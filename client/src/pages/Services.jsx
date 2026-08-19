import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Home, Key, TrendingUp, Scale, BarChart3, ArrowRight } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import { SectionHeading } from '../components/common/SectionHeading';

const ICON_MAP = {
  'Property Sales': Building2,
  'Rentals': Key,
  'Property Management': Home,
  'Investment Consulting': TrendingUp,
  'Legal Assistance': Scale,
  'Valuation': BarChart3
};

export const Services = () => {
  const { services } = useProperties();

  // Fallback services in case context is empty
  const defaultServices = [
    { title: 'Property Sales', description: 'Expert guidance for buying and selling residential and commercial properties.' },
    { title: 'Rentals', description: 'Comprehensive rental services matching quality tenants with premium properties.' },
    { title: 'Property Management', description: 'End-to-end management ensuring your property investments are well-maintained.' },
    { title: 'Investment Consulting', description: 'Strategic advice for maximizing returns on real estate investments.' },
    { title: 'Legal Assistance', description: 'Professional legal support for seamless property transactions and documentation.' },
    { title: 'Valuation', description: 'Accurate market assessments and property valuation services.' }
  ];

  const displayServices = services && services.length > 0 ? services : defaultServices;

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-16">
      {/* Demo Notice Banner */}
      <div className="bg-emerald-950 text-gold-500 text-xs sm:text-sm text-center py-2 px-4 border-b border-gold-600/30">
        All services shown are for demonstration purposes. Actual service offerings must be verified with ZamunG Kor.
      </div>

      {/* Page Hero */}
      <div className="bg-white border-b border-cream-300 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading 
            title="Our Services (Demo)" 
            subtitle="ZamunG Kor Real Estate & Builders offers comprehensive property services — information shown is for demonstration purposes."
            centered
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((service, index) => {
            const Icon = ICON_MAP[service.title] || Building2;
            return (
              <div key={index} className="bg-white p-8 rounded border border-cream-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full">
                <div className="w-14 h-14 bg-emerald-950 rounded flex items-center justify-center mb-6 text-gold-500 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-serif font-bold text-emerald-950 mb-3">{service.title}</h3>
                <p className="text-charcoal-600 text-sm mb-6 flex-grow">{service.description}</p>
                <Link to="/contact" className="inline-flex items-center text-gold-600 font-semibold text-sm hover:text-gold-700 transition-colors mt-auto">
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-emerald-950 rounded-lg p-10 sm:p-16 text-center text-white border border-gold-600/20 shadow-luxury">
          <h2 className="text-3xl font-serif font-bold mb-4">Interested in our services? (Demo)</h2>
          <p className="text-cream-200 mb-8 max-w-2xl mx-auto">
            Get in touch with our demonstration team to discuss how we can assist with your real estate needs.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-gold-600 text-emerald-950 font-bold px-8 py-3 rounded hover:bg-gold-500 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};
