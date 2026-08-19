import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Building2, Tag, ArrowRight } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import { SectionHeading } from '../components/common/SectionHeading';
import { SafeImage } from '../components/common/SafeImage';

export const Projects = () => {
  const { projects } = useProperties();

  const defaultProjects = [
    { 
      name: 'Demo Project Alpha', 
      type: 'Residential Complex',
      location: 'City Center (Demo)', 
      status: 'Under Construction',
      description: 'A demonstration residential complex featuring modern amenities and sustainable design.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      name: 'Demo Project Beta', 
      type: 'Commercial Tower',
      location: 'Business District (Demo)', 
      status: 'Upcoming',
      description: 'Future commercial hub designed for demonstration purposes with state-of-the-art office spaces.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      name: 'Demo Project Gamma', 
      type: 'Mixed-Use Development',
      location: 'Suburbs (Demo)', 
      status: 'Completed',
      description: 'A completed demonstration project blending residential living with retail spaces.',
      image: 'https://images.unsplash.com/photo-1460472178825-e5240623afd5?auto=format&fit=crop&q=80&w=1200'
    }
  ];

  const displayProjects = projects && projects.length > 0 ? projects : defaultProjects;

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'upcoming':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'under construction':
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-16">
      {/* Prominent Demo Notice */}
      <div className="bg-emerald-950 text-gold-500 text-xs sm:text-sm text-center py-3 px-4 border-b border-gold-600/30 font-semibold tracking-wide shadow-inner">
        Projects shown below are demonstration entries. They do not represent verified, confirmed, or official ZamunG Kor projects. Project names, locations, completion dates, and unit counts shown are for demonstration only and must be confirmed by ZamunG Kor.
      </div>

      {/* Page Hero */}
      <div className="bg-white border-b border-cream-300 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading 
            title="Our Projects (Demo)" 
            subtitle="Explore our portfolio of demonstration developments and upcoming ventures."
            centered
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProjects.map((project, index) => (
            <div key={index} className="bg-white rounded overflow-hidden border border-cream-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full">
              
              <div className="relative aspect-video overflow-hidden bg-cream-200">
                <SafeImage 
                  src={project.image || `/images/demo-project-${(index % 3) + 1}.jpg`} 
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  fallbackSrc="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&q=80&w=1200"
                />
                <div className="absolute top-4 right-4">
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border shadow-sm ${getStatusStyle(project.status)}`}>
                    {project.status || 'Under Construction'}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] uppercase font-bold text-emerald-950 bg-cream-100 px-2 py-0.5 rounded border border-cream-200 flex items-center gap-1">
                    <Tag className="w-3 h-3" /> {project.type || 'Development'}
                  </span>
                </div>
                
                <h3 className="text-xl font-serif font-bold text-emerald-950 mb-3 line-clamp-1">{project.name}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-charcoal-600">
                    <MapPin className="w-4 h-4 text-gold-600 mr-2 shrink-0" />
                    <span className="truncate">{project.location || 'Location To be confirmed'}</span>
                  </div>
                  <div className="flex items-center text-sm text-charcoal-600">
                    <Building2 className="w-4 h-4 text-gold-600 mr-2 shrink-0" />
                    <span>Units: {project.units || 'To be confirmed'}</span>
                  </div>
                  <div className="flex items-center text-sm text-charcoal-600">
                    <Calendar className="w-4 h-4 text-gold-600 mr-2 shrink-0" />
                    <span>Completion: {project.completionDate || 'To be confirmed'}</span>
                  </div>
                </div>

                <p className="text-sm text-charcoal-500 mb-6 line-clamp-3 flex-grow">
                  {project.description || 'Project details and description are currently being finalized. Please check back later for full demonstration information.'}
                </p>
                
                <div className="pt-4 border-t border-cream-100 mt-auto">
                  <Link 
                    to="/contact" 
                    className="flex items-center justify-between w-full text-emerald-950 font-semibold hover:text-gold-600 transition-colors"
                  >
                    <span>Request Information</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-emerald-950 rounded-lg p-10 sm:p-16 text-center text-white border border-gold-600/20 shadow-luxury">
          <Building2 className="w-12 h-12 text-gold-500 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-4">Interested in a project? (Demo)</h2>
          <p className="text-cream-200 mb-8 max-w-2xl mx-auto">
            Contact ZamunG Kor for detailed brochures, floor plans, and demonstration pricing information for any of our featured developments.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-gold-600 text-emerald-950 font-bold px-8 py-3 rounded hover:bg-gold-500 transition-colors"
          >
            Contact ZamunG Kor
          </Link>
        </div>
      </div>
    </div>
  );
};
