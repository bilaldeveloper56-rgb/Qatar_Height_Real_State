import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FAF8F5] px-4 text-center py-20">
      <div className="w-16 h-16 rounded-full bg-emerald-950 text-gold-400 flex items-center justify-center mb-6 shadow-md">
        <Building2 className="w-8 h-8" />
      </div>

      <span className="text-xs font-semibold tracking-widest uppercase text-gold-700 block mb-2">
        404 Error
      </span>

      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-emerald-950 mb-3">
        Page Not Found
      </h1>

      <p className="text-xs sm:text-sm text-charcoal-600 max-w-md mb-8 leading-relaxed">
        The page or property resource you requested could not be located in the Qatar Heights demonstration portal.
      </p>

      <Button to="/" variant="primary" size="md" icon={ArrowLeft} iconPosition="left">
        Return to Home Page
      </Button>
    </div>
  );
};
