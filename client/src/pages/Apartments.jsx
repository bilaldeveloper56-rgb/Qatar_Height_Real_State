import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Building2, Search, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { PropertyCard } from '../components/property/PropertyCard';
import { PropertyFilter } from '../components/property/PropertyFilter';
import { SectionHeading } from '../components/common/SectionHeading';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { api } from '../services/api';
import { fallbackApartments } from '../data/demoData';

export const Apartments = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize filters from search parameters
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    type: searchParams.get('type') || 'All',
    bedrooms: searchParams.get('bedrooms') || 'All',
    status: searchParams.get('status') || 'All',
    sort: searchParams.get('sort') || 'latest'
  });

  const [apartments, setApartments] = useState(fallbackApartments);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadApartments = useCallback(async (activeFilters) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.getApartments(activeFilters);
      if (res.success && res.data) {
        setApartments(res.data);
      }
    } catch (err) {
      console.warn('Failed to load apartments from API:', err.message);
      // Client-side fallback filter
      let filtered = [...fallbackApartments];
      if (activeFilters.type && activeFilters.type !== 'All') {
        filtered = filtered.filter((a) => a.type.toLowerCase() === activeFilters.type.toLowerCase());
      }
      if (activeFilters.bedrooms && activeFilters.bedrooms !== 'All') {
        filtered = filtered.filter((a) => a.bedrooms === Number(activeFilters.bedrooms));
      }
      if (activeFilters.status && activeFilters.status !== 'All') {
        filtered = filtered.filter((a) => a.status.toLowerCase() === activeFilters.status.toLowerCase());
      }
      if (activeFilters.search) {
        const q = activeFilters.search.toLowerCase();
        filtered = filtered.filter(
          (a) => a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
        );
      }
      setApartments(filtered);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApartments(filters);
  }, [filters, loadApartments]);

  const handleFilterChange = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);

    // Sync to URL
    const params = {};
    Object.keys(updated).forEach((k) => {
      if (updated[k] && updated[k] !== 'All' && updated[k] !== '') {
        params[k] = updated[k];
      }
    });
    setSearchParams(params);
  };

  const handleReset = () => {
    const resetState = {
      search: '',
      type: 'All',
      bedrooms: 'All',
      status: 'All',
      sort: 'latest'
    };
    setFilters(resetState);
    setSearchParams({});
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* Header Banner */}
      <section className="py-16 bg-emerald-950 text-cream-100 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-400 block mb-2">
            ZamunG Kor Real Estate & Builders • Peshawar
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Apartment Listings
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 max-w-2xl mx-auto leading-relaxed">
            Browse demo listings of studio, 1-bedroom, 2-bedroom, and 3-bedroom residences. All specifications and availability are demonstration records.
          </p>
        </div>
      </section>

      {/* Main Listing Section */}
      <section className="py-12 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <PropertyFilter
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleReset}
            totalResults={apartments.length}
          />

          {/* Results Grid / Loading / Empty State */}
          {isLoading ? (
            <div className="py-24 text-center flex flex-col items-center justify-center">
              <Loader2 className="w-10 h-10 text-gold-600 animate-spin mb-4" />
              <p className="text-sm font-medium text-charcoal-700">Loading demo apartments...</p>
            </div>
          ) : error ? (
            <div className="p-8 bg-red-50 border border-red-300 rounded text-center text-red-900 text-sm max-w-lg mx-auto">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-700" />
              <p>We couldn't load the apartment listings right now. Please try again.</p>
            </div>
          ) : apartments.length === 0 ? (
            <div className="py-20 bg-white border border-cream-300 rounded text-center p-8 max-w-lg mx-auto shadow-sm">
              <Building2 className="w-12 h-12 text-charcoal-400 mx-auto mb-3" />
              <h3 className="font-serif text-lg font-bold text-emerald-950 mb-1">
                No demo apartments match your search.
              </h3>
              <p className="text-xs text-charcoal-600 mb-5">
                Try resetting your bedroom or status filters to view all available demo layouts.
              </p>
              <button
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold bg-emerald-900 text-white rounded hover:bg-emerald-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {apartments.map((apartment) => (
                <PropertyCard key={apartment.id || apartment._id} apartment={apartment} />
              ))}
            </div>
          )}

          {/* Compliance Disclaimer Footnote */}
          <div className="mt-12">
            <DisclaimerBanner variant="inline" />
          </div>
        </div>
      </section>
    </div>
  );
};
