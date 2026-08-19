import React from 'react';
import { AlertCircle, ShieldAlert } from 'lucide-react';

export const DisclaimerBanner = ({
  variant = 'top',
  className = ''
}) => {
  if (variant === 'top') {
    return (
      <div className={`bg-emerald-950 text-gold-300/90 text-xs py-2 px-4 border-b border-emerald-800/60 font-sans ${className}`}>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block px-1.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-gold-500/20 text-gold-300 border border-gold-500/30">
              Demo Concept
            </span>
            <span>
              <strong>Notice:</strong> This is a portfolio concept demonstration created by a MERN Stack Developer — <em>Not the Official ZamunG Kor Real Estate & Builders Website</em>.
            </span>
          </div>
          <span className="text-[11px] text-cream-400/70 hidden md:inline">
            Peshawar Project Concept
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-4 bg-amber-50/80 border border-amber-300/80 rounded-sm text-xs text-amber-950 flex items-start gap-3 ${className}`}>
      <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
      <div className="leading-relaxed">
        <strong className="font-semibold block text-amber-900 mb-0.5">Project Information Disclaimer</strong>
        Information shown in this demo (including availability, floor plans, amenities, and specifications) is for concept demonstration purposes only and must be verified and approved by ZamunG Kor Real Estate & Builders project management before publication.
      </div>
    </div>
  );
};
