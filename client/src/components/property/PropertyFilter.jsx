import React from 'react';
import { Search, RotateCcw, Filter } from 'lucide-react';

export const PropertyFilter = ({
  filters,
  onFilterChange,
  onReset,
  totalResults = 0
}) => {
  return (
    <div className="bg-white p-5 sm:p-6 rounded-sm border border-cream-300 shadow-sm mb-8">
      <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-cream-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gold-600" />
          <h3 className="font-serif text-base font-semibold text-emerald-950">
            Filter Demo Listings
          </h3>
          <span className="text-xs text-charcoal-500 bg-cream-200 px-2 py-0.5 rounded-full">
            {totalResults} {totalResults === 1 ? 'unit' : 'units'} found
          </span>
        </div>

        <button
          onClick={onReset}
          className="text-xs text-charcoal-600 hover:text-emerald-900 flex items-center gap-1.5 px-2.5 py-1 rounded hover:bg-cream-100 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search Input */}
        <div className="lg:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Search Units
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.search || ''}
              onChange={(e) => onFilterChange('search', e.target.value)}
              placeholder="Search by title, floor or keyword..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all"
            />
          </div>
        </div>

        {/* Bedroom Filter */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Bedrooms
          </label>
          <select
            value={filters.bedrooms || 'All'}
            onChange={(e) => onFilterChange('bedrooms', e.target.value)}
            className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded-sm text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all"
          >
            <option value="All">All Bedrooms</option>
            <option value="0">Studio (0 Bed)</option>
            <option value="1">1 Bedroom</option>
            <option value="2">2 Bedrooms</option>
            <option value="3">3 Bedrooms</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Availability Status
          </label>
          <select
            value={filters.status || 'All'}
            onChange={(e) => onFilterChange('status', e.target.value)}
            className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded-sm text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all"
          >
            <option value="All">All Demo Statuses</option>
            <option value="Available">Available (Demo)</option>
            <option value="Reserved">Reserved (Demo)</option>
            <option value="Sold">Sold (Demo)</option>
          </select>
        </div>

        {/* Sort Option */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Sort Order
          </label>
          <select
            value={filters.sort || 'latest'}
            onChange={(e) => onFilterChange('sort', e.target.value)}
            className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded-sm text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all"
          >
            <option value="latest">Latest Listed</option>
            <option value="floor_asc">Floor (Low to High)</option>
            <option value="floor_desc">Floor (High to Low)</option>
            <option value="bedrooms_desc">Bedrooms (High to Low)</option>
            <option value="bedrooms_asc">Bedrooms (Low to High)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
