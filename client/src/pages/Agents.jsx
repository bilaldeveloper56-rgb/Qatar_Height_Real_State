import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { User, Phone, Mail, Briefcase } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import { SectionHeading } from '../components/common/SectionHeading';
import { SafeImage } from '../components/common/SafeImage';

export const Agents = () => {
  const { agents } = useProperties();

  const defaultAgents = [
    { name: 'Demo Agent A', title: 'Property Consultant (Demo)', specialization: 'Residential Sales' },
    { name: 'Demo Agent B', title: 'Senior Broker (Demo)', specialization: 'Commercial Properties' },
    { name: 'Demo Agent C', title: 'Leasing Agent (Demo)', specialization: 'Luxury Rentals' }
  ];

  const displayAgents = agents && agents.length > 0 ? agents : defaultAgents;

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-16">
      {/* Prominent Demo Notice Banner */}
      <div className="bg-emerald-950 text-gold-500 text-xs sm:text-sm text-center py-3 px-4 border-b border-gold-600/30 font-semibold tracking-wide shadow-inner">
        The agents shown below are demonstration profiles. They do not represent actual ZamunG Kor staff. Contact details are not real. Actual agent information to be provided by ZamunG Kor.
      </div>

      {/* Page Hero */}
      <div className="bg-white border-b border-cream-300 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading 
            title="Our Agents (Demo)" 
            subtitle="Meet our demonstration team of real estate professionals."
            centered
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayAgents.map((agent, index) => (
            <div key={index} className="bg-white rounded border border-cream-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
              <div className="p-8 text-center flex flex-col items-center border-b border-cream-100 relative">
                <div className="absolute top-4 right-4 bg-amber-50 text-amber-900 border border-amber-200 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                  Demo Profile
                </div>
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-emerald-950 shadow-sm mb-4">
                  <SafeImage 
                    src={agent.image || `/images/demo-agent-${(index % 3) + 1}.jpg`} 
                    alt={agent.name}
                    className="w-full h-full object-cover"
                    fallbackSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
                  />
                </div>
                <h3 className="text-xl font-serif font-bold text-emerald-950">{agent.name}</h3>
                <p className="text-gold-600 text-sm font-semibold mb-1">{agent.title}</p>
                {agent.specialization && (
                  <div className="flex items-center text-xs text-charcoal-500 mt-2">
                    <Briefcase className="w-3.5 h-3.5 mr-1" />
                    <span>Specialization: {agent.specialization}</span>
                  </div>
                )}
              </div>
              
              <div className="p-6 bg-cream-50 flex-grow flex flex-col justify-center space-y-3">
                <div className="flex items-center text-sm text-charcoal-700 bg-white p-2 rounded border border-cream-200">
                  <Phone className="w-4 h-4 text-emerald-950 mr-3 shrink-0" />
                  <span className="truncate">{agent.phone || 'Contact: To be confirmed'}</span>
                </div>
                <div className="flex items-center text-sm text-charcoal-700 bg-white p-2 rounded border border-cream-200">
                  <Mail className="w-4 h-4 text-emerald-950 mr-3 shrink-0" />
                  <span className="truncate">{agent.email || 'Email: To be confirmed'}</span>
                </div>
              </div>
              
              <div className="p-4 border-t border-cream-200 bg-white mt-auto">
                <Link 
                  to="/contact" 
                  className="block w-full text-center bg-emerald-950 text-white py-2 rounded text-sm font-semibold hover:bg-emerald-900 transition-colors"
                >
                  Send Enquiry
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Join Our Team CTA */}
        <div className="mt-20 bg-white border border-gold-500/30 rounded-lg p-10 sm:p-16 text-center shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-gold-500 text-emerald-950 text-[10px] uppercase font-bold px-3 py-1 rounded-bl">
            Demo Section
          </div>
          <User className="w-12 h-12 text-gold-500 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-emerald-950 mb-4">Join Our Team (Demo)</h2>
          <p className="text-charcoal-600 mb-8 max-w-2xl mx-auto">
            Interested in working with ZamunG Kor? Contact us to learn about demonstration career opportunities.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-emerald-950 text-white font-bold px-8 py-3 rounded hover:bg-emerald-900 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};
