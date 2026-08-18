import React from 'react';
import { Menu, ShieldAlert, Sparkles, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminHeader = ({ onOpenSidebar, title = 'Dashboard Overview' }) => {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-cream-300 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="p-2 rounded text-charcoal-700 hover:bg-cream-100 lg:hidden focus:outline-none"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="font-serif text-lg sm:text-xl font-bold text-emerald-950">
            {title}
          </h1>
          <div className="flex items-center gap-2 text-[11px] text-charcoal-500">
            <span>MERN Stack Property Management</span>
            <span>•</span>
            <span className="text-amber-700 font-medium bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              Demo Environment Active
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold text-emerald-900 bg-cream-100 hover:bg-cream-200 border border-cream-300 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-gold-600" />
          <span>Live Site Preview</span>
        </Link>
      </div>
    </header>
  );
};
