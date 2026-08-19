import React, { useState, useEffect } from 'react';
import { X, Loader2, Plus, Trash2 } from 'lucide-react';

export const ApartmentModal = ({
  isOpen,
  onClose,
  onSubmit,
  apartment = null,
  isSaving = false
}) => {
  const isEdit = !!apartment;

  const [formData, setFormData] = useState({
    title: '',
    propertyType: '2 Bedroom',
    purpose: 'Buy',
    bedrooms: 2,
    bathrooms: 2,
    floor: 1,
    area: 'To be confirmed',
    status: 'Available',
    priceNote: 'Price: Contact for current information',
    description: '',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'],
    features: ['High-speed elevator access', 'Dedicated covered parking', 'Modern kitchen layout']
  });

  const [imageUrlInput, setImageUrlInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (apartment) {
      setFormData({
        title: apartment.title || '',
        propertyType: apartment.propertyType || apartment.type || '2 Bedroom',
        purpose: apartment.purpose || 'Buy',
        bedrooms: apartment.bedrooms ?? 2,
        bathrooms: apartment.bathrooms ?? 2,
        floor: apartment.floor ?? 1,
        area: apartment.area || 'To be confirmed',
        status: apartment.status || 'Available',
        priceNote: apartment.priceNote || 'Price: Contact for current information',
        description: apartment.description || '',
        images: apartment.images?.length ? [...apartment.images] : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'],
        features: apartment.features?.length ? [...apartment.features] : ['High-speed elevator access']
      });
    } else {
      setFormData({
        title: '',
        propertyType: '2 Bedroom',
        purpose: 'Buy',
        bedrooms: 2,
        bathrooms: 2,
        floor: 1,
        area: 'To be confirmed',
        status: 'Available',
        priceNote: 'Price: Contact for current information',
        description: '',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'],
        features: ['High-speed elevator access', 'Dedicated covered parking', 'Modern layout']
      });
    }
    setError('');
  }, [apartment, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'bedrooms' || name === 'bathrooms' || name === 'floor' ? Number(value) : value
    }));
  };

  const handleAddImage = () => {
    if (imageUrlInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, imageUrlInput.trim()]
      }));
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        features: [...prev.features, featureInput.trim()]
      }));
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (index) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Please enter a descriptive property title.');
      return;
    }
    onSubmit({ ...formData, type: formData.propertyType }); // Backward compatibility for `type`
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/80 backdrop-blur-sm animate-fade-in overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-sm border border-cream-300 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col my-8">
        {/* Header */}
        <div className="p-5 border-b border-cream-300 flex items-center justify-between bg-cream-50">
          <div>
            <h3 className="font-serif text-xl font-bold text-emerald-950">
              {isEdit ? 'Edit Demo Property' : 'Add New Demo Property'}
            </h3>
            <span className="text-xs text-charcoal-500">
              {isEdit ? `Updating unit ID: ${apartment.id || apartment._id}` : 'Create a new unit for ZamunG Kor demo'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-charcoal-400 hover:text-charcoal-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
          {error && (
            <div className="p-3 bg-red-50 border border-red-300 text-red-900 text-xs rounded">
              {error}
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
              Property Title / Unit Code *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Luxury Villa, House 42"
              className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Property Type *
              </label>
              <select
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
              >
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial</option>
                <option value="Shop">Shop</option>
                <option value="Office">Office</option>
                <option value="Studio">Studio</option>
                <option value="1 Bedroom">1 Bedroom</option>
                <option value="2 Bedroom">2 Bedroom</option>
                <option value="3 Bedroom">3 Bedroom</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Purpose *
              </label>
              <select
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
              >
                <option value="Buy">Buy</option>
                <option value="Rent">Rent</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Status *
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
              >
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Sold">Sold</option>
                <option value="Rented">Rented</option>
                <option value="Draft">Draft</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Floor (if applicable)
              </label>
              <input
                type="number"
                name="floor"
                min="0"
                max="20"
                value={formData.floor}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
              />
            </div>
          </div>

          {/* Grid row 2: Bedrooms, Bathrooms, Area */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Bedrooms *
              </label>
              <input
                type="number"
                name="bedrooms"
                min="0"
                max="10"
                value={formData.bedrooms}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Bathrooms *
              </label>
              <input
                type="number"
                name="bathrooms"
                min="1"
                max="10"
                value={formData.bathrooms}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Area Spec
              </label>
              <input
                type="text"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="To be confirmed (Approx. 1,200 sq.ft)"
                className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the property..."
              className="w-full px-3 py-2 text-sm bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
            />
          </div>

          {/* Images */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
              Image URLs (Photos)
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="url"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Paste high-res image URL..."
                className="flex-1 px-3 py-1.5 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="px-3 py-1.5 text-xs font-semibold bg-emerald-900 text-white rounded hover:bg-emerald-800 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
            <div className="space-y-1.5 max-h-24 overflow-y-auto">
              {formData.images.map((img, idx) => (
                <div key={idx} className="flex items-center justify-between p-1.5 rounded bg-cream-100 text-xs border border-cream-200">
                  <span className="truncate max-w-sm">{img}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="text-red-600 hover:text-red-800 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
              Features & Amenities
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                placeholder="e.g. Balcony with panoramic view"
                className="flex-1 px-3 py-1.5 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-3 py-1.5 text-xs font-semibold bg-emerald-900 text-white rounded hover:bg-emerald-800 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {formData.features.map((feat, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-cream-200 text-charcoal-800 border border-cream-300">
                  <span>{feat}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(idx)}
                    className="text-red-500 hover:text-red-700 font-bold ml-1"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </form>

        {/* Footer actions */}
        <div className="p-4 border-t border-cream-300 bg-cream-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-charcoal-700 hover:bg-cream-200 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSaving}
            className="px-5 py-2 text-xs font-semibold bg-gold-600 hover:bg-gold-500 text-emerald-950 rounded flex items-center gap-2 shadow-sm disabled:opacity-50"
          >
            {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{isEdit ? 'Save Changes' : 'Create Demo Property'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
