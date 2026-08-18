import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Building2, PhoneCall, ShieldCheck, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { DisclaimerBanner } from './DisclaimerBanner';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Apartments', path: '/apartments' },
    { name: 'Amenities', path: '/amenities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Location', path: '/location' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      <DisclaimerBanner variant="top" />

      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-emerald-950/95 backdrop-blur-md shadow-lg border-b border-emerald-900/60 py-3'
            : 'bg-emerald-950 border-b border-emerald-900/40 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center text-emerald-950 shadow-md transition-transform group-hover:scale-105">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold tracking-widest text-cream-50 uppercase leading-none">
                Qatar Heights
              </span>
              <span className="text-[10px] tracking-wider uppercase text-gold-400 font-medium mt-0.5 flex items-center gap-1">
                <span>Danish Abad</span>
                <span className="text-cream-400/60">•</span>
                <span>Peshawar</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors relative py-1 focus:outline-none ${
                  isActive(link.path)
                    ? 'text-gold-400 font-semibold'
                    : 'text-cream-200/90 hover:text-white'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/admin"
              className="text-xs px-2.5 py-1.5 rounded text-cream-300/80 hover:text-gold-300 hover:bg-emerald-900/60 transition-colors flex items-center gap-1 border border-emerald-800/40"
              title="MERN Admin Dashboard Demo"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
              <span>Admin Demo</span>
            </Link>

            <Button
              to="/contact"
              variant="gold"
              size="sm"
              icon={PhoneCall}
              iconPosition="left"
            >
              Request Information
            </Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/admin"
              className="text-xs px-2 py-1 rounded text-gold-300 bg-emerald-900/80 border border-emerald-800"
            >
              Admin Demo
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded text-cream-200 hover:text-white hover:bg-emerald-900/50 focus:outline-none focus:ring-2 focus:ring-gold-500"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-emerald-900/80 bg-emerald-950/98 backdrop-blur-xl px-4 pt-4 pb-6 shadow-2xl animate-fade-in">
            <div className="flex flex-col space-y-1 mb-5">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-sm text-base font-medium tracking-wide transition-colors ${
                    isActive(link.path)
                      ? 'bg-emerald-900/80 text-gold-400 font-semibold'
                      : 'text-cream-200 hover:bg-emerald-900/40 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-cream-500" />
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-emerald-900/60 flex flex-col gap-2.5">
              <Button
                to="/contact"
                variant="gold"
                size="md"
                className="w-full"
                icon={PhoneCall}
              >
                Request Information
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
