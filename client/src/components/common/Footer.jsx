import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Mail, Phone, ExternalLink, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-cream-200 border-t border-emerald-900/80 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Brand & Project Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center text-emerald-950 shadow-md">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold tracking-widest text-cream-50 uppercase">
                  Qatar Heights
                </span>
                <span className="text-[10px] tracking-wider uppercase text-gold-400 font-medium">
                  Danish Abad • Peshawar
                </span>
              </div>
            </Link>

            <p className="text-sm text-cream-300/80 leading-relaxed max-w-sm">
              A contemporary residential concept designed for elevated urban living in Danish Abad, Peshawar. Exploring thoughtfully arranged apartments, resident amenities, and architectural quality.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold bg-gold-500/15 text-gold-300 border border-gold-500/30">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                MERN Stack Sales & Portfolio Demo
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-cream-50 mb-4 tracking-wide">
              Explore Project
            </h4>
            <ul className="space-y-2.5 text-sm text-cream-300/80">
              <li>
                <Link to="/" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                  About Concept
                </Link>
              </li>
              <li>
                <Link to="/apartments" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                  Apartment Listings
                </Link>
              </li>
              <li>
                <Link to="/amenities" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                  Resident Amenities
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                  Visual Gallery
                </Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                  Location & Area
                </Link>
              </li>
            </ul>
          </div>

          {/* Apartment Types */}
          <div>
            <h4 className="font-serif text-base font-semibold text-cream-50 mb-4 tracking-wide">
              Demo Unit Types
            </h4>
            <ul className="space-y-2.5 text-sm text-cream-300/80">
              <li>
                <Link to="/apartments?type=Studio" className="hover:text-gold-400 transition-colors">
                  Studio Executive
                </Link>
              </li>
              <li>
                <Link to="/apartments?type=1+Bedroom" className="hover:text-gold-400 transition-colors">
                  1 Bedroom Residence
                </Link>
              </li>
              <li>
                <Link to="/apartments?type=2+Bedroom" className="hover:text-gold-400 transition-colors">
                  2 Bedroom Corner Suite
                </Link>
              </li>
              <li>
                <Link to="/apartments?type=3+Bedroom" className="hover:text-gold-400 transition-colors">
                  3 Bedroom Royal Suite
                </Link>
              </li>
              <li>
                <Link to="/apartments" className="hover:text-gold-400 transition-colors text-gold-400 flex items-center gap-1 text-xs mt-2">
                  <span>View all demo units</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Demo Contact */}
          <div>
            <h4 className="font-serif text-base font-semibold text-cream-50 mb-4 tracking-wide">
              Location & Enquiries
            </h4>
            <div className="space-y-3 text-sm text-cream-300/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Danish Abad, University Road Corridor, Peshawar, Khyber Pakhtunkhwa</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-xs">enquiry.demo@qatarheights.pk</span>
              </div>
              <div className="pt-2">
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-gold-300 hover:text-white bg-emerald-900/60 px-3 py-1.5 rounded border border-emerald-800 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                  <span>Admin Dashboard Demo</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Prominent Mandatory Compliance & Demo Disclaimers */}
        <div className="border-t border-emerald-900/70 pt-8 pb-6">
          <div className="bg-emerald-900/40 border border-gold-500/20 rounded-sm p-4 sm:p-5 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h5 className="text-sm font-semibold text-gold-300 tracking-wide">
                Concept Demo — Not the Official Qatar Heights Website.
              </h5>
              <p className="text-xs text-cream-300/75 leading-relaxed">
                Project information, apartment availability, pricing, amenities, and contact details shown across this demonstration must be verified and approved by Qatar Heights management before publication.
              </p>
            </div>
            <Link
              to="/about"
              className="text-xs whitespace-nowrap text-gold-400 hover:text-white underline underline-offset-4 shrink-0"
            >
              Read Full Notice
            </Link>
          </div>
        </div>

        {/* Copyright and Signature */}
        <div className="border-t border-emerald-900/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-400/60">
          <p>© {new Date().getFullYear()} Qatar Heights Real Estate Demo. All demo rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Built with React, Tailwind CSS, Express & MongoDB</span>
            <span>•</span>
            <Link to="/contact" className="hover:text-gold-400 transition-colors">
              Submit Demo Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
