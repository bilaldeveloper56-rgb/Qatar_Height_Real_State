import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';

export const EnquiryForm = ({
  defaultApartmentType = 'General Enquiry',
  defaultPropertyType = null,
  apartmentId = null,
  propertyId = null,
  apartmentTitle = null,
  propertyTitle = null,
  className = ''
}) => {
  const { showNotification } = useNotification();

  const activeTitle = propertyTitle || apartmentTitle;
  const activeId = propertyId || apartmentId || '';
  const activeType = defaultPropertyType || defaultApartmentType;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredContact: 'Phone',
    apartmentType: activeType,
    apartmentId: activeId,
    message: activeTitle
      ? `Hello, I would like to request property information, floor plans, and official updates for ${activeTitle} in Peshawar.`
      : 'Hello, I am interested in learning more about the ZamunG Kor property listings and projects in Peshawar.'
  });

  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Full name is required (at least 2 characters)';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      errors.phone = 'Valid contact phone number is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = 'Valid email address is required';
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      errors.message = 'Please provide a message (minimum 5 characters)';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await api.submitEnquiry(formData);
      setStatus('success');
      showNotification('Your enquiry has been received in our demo system. An advisor will contact you shortly.', 'success');
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        preferredContact: 'Phone',
        apartmentType: defaultApartmentType,
        apartmentId: apartmentId || '',
        message: ''
      });
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || 'Failed to submit enquiry. Please try again.');
      showNotification(err.message || 'Failed to submit enquiry', 'error');
    }
  };

  return (
    <div className={`bg-white p-6 sm:p-8 rounded-sm border border-cream-300 shadow-luxury ${className}`}>
      <div className="mb-6">
        <span className="text-[11px] font-semibold tracking-widest uppercase text-gold-700 block mb-1">
          Direct Project Communication
        </span>
        <h3 className="font-serif text-2xl font-bold text-emerald-950">
          Request Property Information
        </h3>
        <p className="text-xs text-charcoal-600 mt-1">
          Submit your contact details to receive official brochures, floor plans, and verified updates.
        </p>
      </div>

      {status === 'success' ? (
        <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-sm text-center animate-fade-in">
          <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto mb-3" />
          <h4 className="font-serif text-lg font-bold text-emerald-950 mb-1">
            Thank you. Your enquiry has been submitted in this demo.
          </h4>
          <p className="text-xs text-emerald-900 leading-relaxed max-w-sm mx-auto mb-4">
            Your demonstration enquiry has been logged successfully and is visible in the Admin Dashboard for evaluation.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="px-4 py-2 text-xs font-semibold bg-emerald-900 text-white rounded-sm hover:bg-emerald-800 transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {errorMessage && (
            <div className="p-3.5 bg-red-50 border border-red-300 rounded-sm text-xs text-red-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Tariq Khan"
              className={`w-full px-3.5 py-2.5 text-sm bg-cream-50/60 border rounded-sm focus:outline-none transition-all ${
                fieldErrors.name
                  ? 'border-red-400 focus:ring-1 focus:ring-red-500'
                  : 'border-cream-300 focus:ring-1 focus:ring-gold-500 focus:border-gold-500'
              }`}
            />
            {fieldErrors.name && (
              <span className="text-[11px] text-red-600 mt-1 block">{fieldErrors.name}</span>
            )}
          </div>

          {/* Contact Row: Phone & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +92 300 1234567"
                className={`w-full px-3.5 py-2.5 text-sm bg-cream-50/60 border rounded-sm focus:outline-none transition-all ${
                  fieldErrors.phone
                    ? 'border-red-400 focus:ring-1 focus:ring-red-500'
                    : 'border-cream-300 focus:ring-1 focus:ring-gold-500 focus:border-gold-500'
                }`}
              />
              {fieldErrors.phone && (
                <span className="text-[11px] text-red-600 mt-1 block">{fieldErrors.phone}</span>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. tariq@example.com"
                className={`w-full px-3.5 py-2.5 text-sm bg-cream-50/60 border rounded-sm focus:outline-none transition-all ${
                  fieldErrors.email
                    ? 'border-red-400 focus:ring-1 focus:ring-red-500'
                    : 'border-cream-300 focus:ring-1 focus:ring-gold-500 focus:border-gold-500'
                }`}
              />
              {fieldErrors.email && (
                <span className="text-[11px] text-red-600 mt-1 block">{fieldErrors.email}</span>
              )}
            </div>
          </div>

          {/* Preferred Contact & Unit Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Preferred Contact
              </label>
              <select
                name="preferredContact"
                value={formData.preferredContact}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm bg-cream-50/60 border border-cream-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all"
              >
                <option value="Phone">Phone</option>
                <option value="Email">Email</option>
                <option value="WhatsApp">WhatsApp</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Property Type Preference
              </label>
              <select
                name="apartmentType"
                value={formData.apartmentType}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm bg-cream-50/60 border border-cream-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all"
              >
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial Space</option>
                <option value="General Enquiry">General Project Enquiry</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
              Enquiry Message <span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us what information or floor plans you would like to explore..."
              className={`w-full px-3.5 py-2.5 text-sm bg-cream-50/60 border rounded-sm focus:outline-none transition-all ${
                fieldErrors.message
                  ? 'border-red-400 focus:ring-1 focus:ring-red-500'
                  : 'border-cream-300 focus:ring-1 focus:ring-gold-500 focus:border-gold-500'
              }`}
            />
            {fieldErrors.message && (
              <span className="text-[11px] text-red-600 mt-1 block">{fieldErrors.message}</span>
            )}
          </div>

          {/* Small Demo Notice */}
          <p className="text-[11px] text-charcoal-500 leading-snug">
            * Submissions are recorded in the portfolio demo database. No actual commercial transactions or unverified sales will occur.
          </p>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-3 px-6 rounded-sm bg-emerald-900 hover:bg-emerald-800 text-cream-100 font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-sm hover:shadow-luxury transition-all cursor-pointer disabled:opacity-60"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                <span>Processing Enquiry...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-gold-400" />
                <span>Submit Enquiry</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
