import React, { useState } from 'react';
import { X, Mail, Phone, Calendar, User, CheckCircle, Clock } from 'lucide-react';
import { Badge } from '../common/Badge';

export const EnquiryViewModal = ({
  isOpen,
  onClose,
  enquiry,
  onStatusChange,
  isUpdating = false
}) => {
  if (!isOpen || !enquiry) return null;

  const statusVariant = {
    New: 'available',
    Contacted: 'gold',
    'Follow-up': 'reserved',
    Closed: 'neutral'
  }[enquiry.status] || 'neutral';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-sm border border-cream-300 shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b border-cream-300 bg-cream-50 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-lg font-bold text-emerald-950">
              Customer Enquiry Record
            </h3>
            <span className="text-xs text-charcoal-500">
              ID: {enquiry.id || enquiry._id} • Recorded in Demo Database
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-charcoal-400 hover:text-charcoal-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Status Bar */}
          <div className="p-3 bg-cream-100 rounded flex items-center justify-between border border-cream-200">
            <span className="text-xs font-semibold text-charcoal-700">Current Lead Status:</span>
            <div className="flex items-center gap-2">
              <Badge variant={statusVariant} size="sm">
                {enquiry.status}
              </Badge>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-3 p-2.5 rounded bg-cream-50 border border-cream-200">
              <User className="w-4 h-4 text-gold-700 shrink-0" />
              <div>
                <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Lead Name</span>
                <span className="font-semibold text-charcoal-900 text-sm">{enquiry.name}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 p-2.5 rounded bg-cream-50 border border-cream-200">
                <Phone className="w-4 h-4 text-gold-700 shrink-0" />
                <div className="overflow-hidden">
                  <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Phone</span>
                  <span className="text-charcoal-800 truncate block">{enquiry.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded bg-cream-50 border border-cream-200">
                <Mail className="w-4 h-4 text-gold-700 shrink-0" />
                <div className="overflow-hidden">
                  <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Email</span>
                  <span className="text-charcoal-800 truncate block">{enquiry.email}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-2.5 rounded bg-cream-50 border border-cream-200">
                <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Unit Type Interest</span>
                <span className="font-medium text-emerald-900">{enquiry.apartmentType || 'General Enquiry'}</span>
              </div>

              <div className="p-2.5 rounded bg-cream-50 border border-cream-200">
                <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Received Timestamp</span>
                <span className="text-charcoal-700">
                  {new Date(enquiry.createdAt || Date.now()).toLocaleDateString()} at{' '}
                  {new Date(enquiry.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>

          {/* Enquiry Message */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-700 block mb-1.5">
              Prospect Message
            </span>
            <div className="p-3.5 bg-cream-50 rounded border border-cream-300 text-xs text-charcoal-800 leading-relaxed max-h-36 overflow-y-auto">
              {enquiry.message}
            </div>
          </div>

          {/* Status Update Quick Select */}
          <div className="pt-2 border-t border-cream-200">
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2">
              Update Pipeline Status
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['New', 'Contacted', 'Follow-up', 'Closed'].map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={isUpdating || enquiry.status === s}
                  onClick={() => onStatusChange(enquiry.id || enquiry._id, s)}
                  className={`px-3 py-2 rounded text-xs font-semibold transition-all ${
                    enquiry.status === s
                      ? 'bg-emerald-900 text-white shadow-sm ring-2 ring-emerald-600'
                      : 'bg-cream-100 hover:bg-cream-200 text-charcoal-800 border border-cream-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-cream-300 bg-cream-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold bg-emerald-900 text-cream-100 rounded hover:bg-emerald-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
