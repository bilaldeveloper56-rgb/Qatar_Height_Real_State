import React, { useState } from 'react';
import { MessageSquare, AlertCircle, PhoneCall, X } from 'lucide-react';
import { Button } from '../common/Button';

export const WhatsAppButton = ({ unitTitle = null }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm text-sm font-semibold text-emerald-950 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 transition-all shadow-sm cursor-pointer"
        title="WhatsApp Channel (Demo Notice)"
      >
        <MessageSquare className="w-4 h-4 text-emerald-800" />
        <span>Official WhatsApp Number to be Provided by Management</span>
      </button>

      {/* Compliance Dialog Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/80 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-sm border border-cream-300 shadow-2xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-1 text-charcoal-400 hover:text-charcoal-800 rounded focus:outline-none"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-emerald-950">
                  Official WhatsApp Contact
                </h4>
                <span className="text-xs text-charcoal-500">Contact Policy Notice</span>
              </div>
            </div>

            <div className="text-xs text-charcoal-700 space-y-2.5 mb-6 leading-relaxed bg-cream-100 p-4 rounded border border-cream-300">
              <p>
                <strong>Notice:</strong> To preserve compliance and authenticity, this demonstration does not fabricate unauthorized phone numbers for the Qatar Heights project.
              </p>
              <p>
                Official direct WhatsApp routing will be enabled upon verified management onboarding and publication approval.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                to="/contact"
                variant="gold"
                size="sm"
                className="flex-1"
                onClick={() => setShowModal(false)}
                icon={PhoneCall}
              >
                Submit Demo Enquiry
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowModal(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
