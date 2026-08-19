import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Building2, Home, MapPin, Bed, DollarSign, ArrowRight } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import { PropertyCard } from '../components/property/PropertyCard';
import { SectionHeading } from '../components/common/SectionHeading';

export const Properties = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { apartments, loading } = useProperties();
  
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    purpose: searchParams.get('purpose') || 'All',
    type: searchParams.get('type') || 'All',
    location: searchParams.get('location') || '',
    bedrooms: searchParams.get('bedrooms') || 'Any',
    status: searchParams.get('status') || 'All',
    search: searchParams.get('search') || '',
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'All' && value !== 'Any') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const filteredProperties = apartments?.filter(property => {
    if (filters.purpose !== 'All' && property.purpose !== filters.purpose) return false;
    
    const propType = property.propertyType || property.type;
    if (filters.type !== 'All' && propType !== filters.type) return false;
    
    if (filters.bedrooms !== 'Any') {
      if (filters.bedrooms === '4+') {
        if ((property.bedrooms || 0) < 4) return false;
      } else {
        if (String(property.bedrooms) !== filters.bedrooms) return false;
      }
    }
    
    if (filters.status !== 'All' && property.status !== filters.status) return false;
    
    if (filters.location) {
      const locationMatch = (property.location?.area || property.title || '').toLowerCase().includes(filters.location.toLowerCase());
      if (!locationMatch) return false;
    }
    
    if (filters.search) {
      const searchMatch = (property.title + ' ' + (property.description || '')).toLowerCase().includes(filters.search.toLowerCase());
      if (!searchMatch) return false;
    }
    
    return true;
  }) || [];

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-16">
      {/* Demo Notice Banner */}
      <div className="bg-emerald-950 text-gold-500 text-xs sm:text-sm text-center py-2 px-4 border-b border-gold-600/30">
        All properties shown are demonstration listings. Prices, availability and details must be verified with ZamunG Kor.
      </div>

      {/* Page Hero */}
      <div className="bg-white border-b border-cream-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <SectionHeading 
            title="Properties (Demo)" 
            subtitle="Explore our exclusive collection of luxury residential and commercial spaces."
            centered
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle */}
          <button 
            className="lg:hidden flex items-center justify-center gap-2 bg-emerald-950 text-white p-3 rounded shadow-sm"
            onClick={() => setShowMobileFilters(true)}
          >
            <SlidersHorizontal className="w-5 h-5 text-gold-500" />
            <span>Filter Properties</span>
          </button>

          {/* Filters Sidebar */}
          <div className={`
            fixed inset-0 z-50 bg-white p-6 lg:p-0 overflow-y-auto lg:overflow-visible transition-transform transform
            ${showMobileFilters ? 'translate-x-0' : '-translate-x-full'}
            lg:relative lg:translate-x-0 lg:w-1/4 lg:bg-transparent lg:block
          `}>
            <div className="flex justify-between items-center lg:hidden mb-6">
              <h2 className="text-xl font-serif font-bold text-emerald-950">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)}>
                <X className="w-6 h-6 text-charcoal-500" />
              </button>
            </div>

            <div className="space-y-6 lg:bg-white lg:p-6 lg:rounded lg:border lg:border-cream-300 lg:shadow-sm">
              <div>
                <label className="block text-sm font-semibold text-emerald-950 mb-2">Search</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    placeholder="Search properties..."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-cream-300 rounded focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                  />
                  <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-950 mb-2">Purpose</label>
                <div className="flex bg-cream-100 p-1 rounded">
                  {['All', 'Buy', 'Rent'].map(p => (
                    <button
                      key={p}
                      onClick={() => handleFilterChange('purpose', p)}
                      className={`flex-1 text-sm py-1.5 rounded transition-colors ${filters.purpose === p ? 'bg-white shadow-sm font-semibold text-emerald-950' : 'text-charcoal-600 hover:text-emerald-950'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-950 mb-2">Property Type</label>
                <select 
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="w-full p-2 text-sm border border-cream-300 rounded focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                >
                  <option value="All">All Types</option>
                  <option value="House">House</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Shop">Shop</option>
                  <option value="Office">Office</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-950 mb-2">Location/Area</label>
                <input 
                  type="text" 
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  placeholder="e.g. DHA, Bahria"
                  className="w-full p-2 text-sm border border-cream-300 rounded focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-950 mb-2">Bedrooms</label>
                <div className="flex gap-2">
                  {['Any', '1', '2', '3', '4+'].map(b => (
                    <button
                      key={b}
                      onClick={() => handleFilterChange('bedrooms', b)}
                      className={`flex-1 text-sm py-1.5 border rounded transition-colors ${filters.bedrooms === b ? 'bg-emerald-950 text-white border-emerald-950' : 'bg-white text-charcoal-700 border-cream-300 hover:border-emerald-950'}`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-950 mb-2">Status</label>
                <select 
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="w-full p-2 text-sm border border-cream-300 rounded focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="Available">Available</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Sold">Sold</option>
                  <option value="Rented">Rented</option>
                </select>
              </div>
              
              <button 
                onClick={() => {
                  setFilters({ purpose: 'All', type: 'All', location: '', bedrooms: 'Any', status: 'All', search: '' });
                  setSearchParams(new URLSearchParams());
                }}
                className="w-full py-2 text-sm font-semibold text-charcoal-500 hover:text-emerald-950 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Results Area */}
          <div className="w-full lg:w-3/4">
            <div className="mb-6 flex justify-between items-end border-b border-cream-300 pb-4">
              <h2 className="text-lg font-serif font-bold text-emerald-950">
                Showing {filteredProperties.length} properties (Demo)
              </h2>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="animate-pulse bg-white border border-cream-200 rounded overflow-hidden">
                    <div className="bg-cream-200 aspect-[4/3] w-full"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-cream-200 rounded w-3/4"></div>
                      <div className="h-4 bg-cream-200 rounded w-1/2"></div>
                      <div className="h-4 bg-cream-200 rounded w-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map(property => (
                  <PropertyCard key={property._id || property.id} apartment={property} />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 text-center rounded border border-cream-300 shadow-sm">
                <Search className="w-12 h-12 text-cream-300 mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-emerald-950 mb-2">No properties found</h3>
                <p className="text-charcoal-600">No properties match your search. Try adjusting your filters.</p>
                <button 
                  onClick={() => {
                    setFilters({ purpose: 'All', type: 'All', location: '', bedrooms: 'Any', status: 'All', search: '' });
                    setSearchParams(new URLSearchParams());
                  }}
                  className="mt-6 px-4 py-2 bg-emerald-950 text-white rounded text-sm hover:bg-emerald-900 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
