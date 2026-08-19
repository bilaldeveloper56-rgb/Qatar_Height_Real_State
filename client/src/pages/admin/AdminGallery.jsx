import React, { useState, useEffect } from 'react';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Filter,
  Loader2,
  X
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { SafeImage } from '../../components/common/SafeImage';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { api } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { fallbackGallery } from '../../data/demoData';

export const AdminGallery = () => {
  const { showNotification } = useNotification();

  const [items, setItems] = useState(fallbackGallery);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPhoto, setNewPhoto] = useState({
    title: '',
    category: 'Exterior',
    image: '',
    altText: ''
  });
  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    id: null,
    title: ''
  });
  const [isSaving, setIsSaving] = useState(false);

  const categories = ['All', 'Exterior', 'Apartments', 'Interior', 'Amenities', 'Location'];

  const loadGallery = async () => {
    setIsLoading(true);
    try {
      const res = await api.getGallery(activeCategory);
      if (res.success && res.data) {
        setItems(res.data);
      }
    } catch (err) {
      console.warn('Admin gallery fetch failed:', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, [activeCategory]);

  const handleAddPhoto = async (e) => {
    e.preventDefault();
    if (!newPhoto.title.trim() || !newPhoto.image.trim()) {
      showNotification('Please fill in title and image URL', 'warning');
      return;
    }

    setIsSaving(true);
    try {
      await api.addGalleryItem(newPhoto);
      showNotification('Demo photo added successfully!', 'success');
      setIsAddModalOpen(false);
      setNewPhoto({ title: '', category: 'Exterior', image: '', altText: '' });
      loadGallery();
    } catch (err) {
      showNotification(err.message || 'Failed to add photo', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePhoto = async () => {
    if (!deleteConfirm.id) return;
    setIsSaving(true);
    try {
      await api.deleteGalleryItem(deleteConfirm.id);
      showNotification('Photo removed from demo gallery.', 'success');
      setDeleteConfirm({ isOpen: false, id: null, title: '' });
      loadGallery();
    } catch (err) {
      showNotification(err.message || 'Failed to delete photo', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-emerald-950">
            Gallery & Media Management
          </h2>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Organize architectural concept imagery across Exterior, Interior, and Amenities categories.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-emerald-900 hover:bg-emerald-800 text-cream-100 font-semibold text-xs rounded flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4 text-gold-400" />
          <span>Add Demo Photo</span>
        </button>
      </div>

      {/* Categories Filter Bar */}
      <div className="bg-white p-4 rounded-sm border border-cream-300 shadow-sm flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-charcoal-700 mr-2 flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-gold-600" />
          <span>Category:</span>
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded text-xs font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-emerald-900 text-white shadow-sm'
                : 'bg-cream-100 text-charcoal-700 hover:bg-cream-200 border border-cream-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {isLoading ? (
        <div className="py-20 text-center flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-gold-600 animate-spin mb-3" />
          <p className="text-xs text-charcoal-600">Loading gallery photos...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white p-12 text-center rounded border border-cream-300 text-xs text-charcoal-600">
          No photos found in category "{activeCategory}".
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((photo) => {
            const photoId = photo.id || photo._id;
            return (
              <div
                key={photoId}
                className="bg-white rounded-sm border border-cream-300 shadow-sm overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative aspect-[4/3] bg-charcoal-900">
                  <SafeImage
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                    fallbackSrc="/images/placeholder-luxury.svg"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-emerald-950/80 text-gold-300 backdrop-blur-sm">
                    {photo.category}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h4 className="font-serif text-sm font-bold text-emerald-950 mb-3 line-clamp-2">
                    {photo.title}
                  </h4>

                  <div className="pt-3 border-t border-cream-200 flex items-center justify-between">
                    <span className="text-[10px] text-charcoal-400">Demo Image</span>
                    <button
                      onClick={() =>
                        setDeleteConfirm({
                          isOpen: true,
                          id: photoId,
                          title: photo.title
                        })
                      }
                      className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                      title="Delete Photo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Photo Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/80 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-sm border border-cream-300 shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <h3 className="font-serif text-lg font-bold text-emerald-950">
                Add Demo Gallery Photo
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded text-charcoal-400 hover:text-charcoal-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddPhoto} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                  Photo Title *
                </label>
                <input
                  type="text"
                  value={newPhoto.title}
                  onChange={(e) => setNewPhoto({ ...newPhoto, title: e.target.value })}
                  placeholder="e.g. Master Bedroom Balcony Perspective"
                  className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                  Category *
                </label>
                <select
                  value={newPhoto.category}
                  onChange={(e) => setNewPhoto({ ...newPhoto, category: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
                >
                  <option value="Exterior">Exterior</option>
                  <option value="Apartments">Apartments</option>
                  <option value="Interior">Interior</option>
                  <option value="Amenities">Amenities</option>
                  <option value="Location">Location</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                  Image URL (Direct link) *
                </label>
                <input
                  type="url"
                  value={newPhoto.image}
                  onChange={(e) => setNewPhoto({ ...newPhoto, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
                  required
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs text-charcoal-700 hover:bg-cream-200 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 text-xs font-semibold bg-emerald-900 text-white rounded hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Photo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, id: null, title: '' })}
        onConfirm={handleDeletePhoto}
        title="Delete Photo"
        message={`Are you sure you want to remove "${deleteConfirm.title}" from the demo gallery?`}
        confirmText="Yes, Delete"
        isLoading={isSaving}
      />
    </div>
  );
};
