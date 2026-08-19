import React, { useState, useEffect } from 'react';
import {
  Building2,
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  Layers,
  Loader2,
  Filter
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { SafeImage } from '../../components/common/SafeImage';
import { ApartmentModal } from '../../components/admin/ApartmentModal';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { api } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { useProperties } from '../../context/PropertyContext';

export const AdminApartments = () => {
  const { showNotification } = useNotification();
  const { fetchApartments: refreshGlobalApartments, fetchStats } = useProperties();

  const [apartments, setApartments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals
  const [modalState, setModalState] = useState({
    isOpen: false,
    apartment: null
  });
  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    apartmentId: null,
    title: ''
  });
  const [isSaving, setIsSaving] = useState(false);

  const loadApartments = async () => {
    setIsLoading(true);
    try {
      const res = await api.getApartments({
        search: searchTerm,
        type: typeFilter,
        status: statusFilter
      });
      if (res.success && res.data) {
        setApartments(res.data);
      }
    } catch (err) {
      showNotification(err.message || 'Failed to load properties', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadApartments();
  }, [searchTerm, typeFilter, statusFilter]);

  const handleCreateOrUpdate = async (formData) => {
    setIsSaving(true);
    try {
      if (modalState.apartment) {
        const id = modalState.apartment.id || modalState.apartment._id;
        await api.updateApartment(id, formData);
        showNotification('Demo property updated successfully!', 'success');
      } else {
        await api.createApartment(formData);
        showNotification('New demo property created!', 'success');
      }
      setModalState({ isOpen: false, apartment: null });
      loadApartments();
      refreshGlobalApartments();
      fetchStats();
    } catch (err) {
      showNotification(err.message || 'Failed to save property', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm.apartmentId) return;
    setIsSaving(true);
    try {
      await api.deleteApartment(deleteConfirm.apartmentId);
      showNotification('Demo property removed successfully.', 'success');
      setDeleteConfirm({ isOpen: false, apartmentId: null, title: '' });
      loadApartments();
      refreshGlobalApartments();
      fetchStats();
    } catch (err) {
      showNotification(err.message || 'Failed to delete property', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStatusToggle = async (apt, newStatus) => {
    const id = apt.id || apt._id;
    try {
      await api.updateApartment(id, { ...apt, status: newStatus });
      showNotification(`Unit status changed to '${newStatus}'`, 'success');
      loadApartments();
      refreshGlobalApartments();
      fetchStats();
    } catch (err) {
      showNotification(err.message || 'Failed to update status', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Title and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-emerald-950">
            Properties Management
          </h2>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Manage demo listings, unit floor assignments, and reservation statuses.
          </p>
        </div>

        <button
          onClick={() => setModalState({ isOpen: true, apartment: null })}
          className="px-4 py-2.5 bg-emerald-900 hover:bg-emerald-800 text-cream-100 font-semibold text-xs rounded flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 text-gold-400" />
          <span>Add Demo Property</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-sm border border-cream-300 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search property title or unit number..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
          >
            <option value="All">All Types</option>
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
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Reserved">Reserved</option>
            <option value="Sold">Sold</option>
            <option value="Rented">Rented</option>
            <option value="Draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Properties Table */}
      <div className="bg-white rounded-sm border border-cream-300 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-gold-600 animate-spin mb-3" />
            <p className="text-xs text-charcoal-600">Loading properties inventory...</p>
          </div>
        ) : apartments.length === 0 ? (
          <div className="py-16 text-center text-xs text-charcoal-600">
            No demo properties found matching current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream-100/80 text-charcoal-700 uppercase tracking-wider text-[11px] border-b border-cream-300">
                <tr>
                  <th className="py-3 px-4">Property Title</th>
                  <th className="py-3 px-4">Purpose</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Floor</th>
                  <th className="py-3 px-4">Beds / Baths</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200">
                {apartments.map((apt) => {
                  const aptId = apt.id || apt._id;
                  const statusVariant = {
                    Available: 'available',
                    Reserved: 'reserved',
                    Sold: 'sold'
                  }[apt.status] || 'neutral';

                  return (
                    <tr key={aptId} className="hover:bg-cream-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded shrink-0 overflow-hidden border border-cream-300">
                            <SafeImage
                              src={apt.images?.[0]}
                              alt={apt.title}
                              className="w-full h-full object-cover"
                              fallbackSrc="/images/placeholder-luxury.svg"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="font-semibold text-emerald-950 block truncate max-w-xs sm:max-w-sm">
                              {apt.title}
                            </span>
                            <span className="text-[10px] text-charcoal-400">
                              ID: {aptId} • Demo Listing
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        {apt.purpose ? (
                          <Badge variant={apt.purpose === 'Rent' ? 'emerald' : 'gold'} size="xs">
                            {apt.purpose}
                          </Badge>
                        ) : (
                          <span className="text-charcoal-400">-</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 font-medium text-charcoal-800">
                        {apt.propertyType || apt.type}
                      </td>

                      <td className="py-3.5 px-4 text-charcoal-700">
                        {apt.location?.area || '-'}
                      </td>

                      <td className="py-3.5 px-4 text-charcoal-700">
                        {apt.floor ? `Floor ${apt.floor}` : '-'}
                      </td>

                      <td className="py-3.5 px-4 text-charcoal-600">
                        {apt.bedrooms === 0 ? 'Studio' : apt.bedrooms ? `${apt.bedrooms} Bed` : '-'} / {apt.bathrooms ? `${apt.bathrooms} Bath` : '-'}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <select
                            value={apt.status}
                            onChange={(e) => handleStatusToggle(apt, e.target.value)}
                            className="text-xs bg-cream-50 border border-cream-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-gold-500 font-medium"
                          >
                            <option value="Available">Available</option>
                            <option value="Reserved">Reserved</option>
                            <option value="Sold">Sold</option>
                            <option value="Rented">Rented</option>
                            <option value="Draft">Draft</option>
                          </select>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`/properties/${aptId}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 text-charcoal-500 hover:text-emerald-900 hover:bg-cream-100 rounded"
                            title="Preview on Public Site"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>

                          <button
                            onClick={() => setModalState({ isOpen: true, apartment: apt })}
                            className="p-1.5 text-charcoal-600 hover:text-gold-700 hover:bg-cream-100 rounded"
                            title="Edit Property"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() =>
                              setDeleteConfirm({
                                isOpen: true,
                                apartmentId: aptId,
                                title: apt.title
                              })
                            }
                            className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                            title="Delete Demo Property"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit/Create Modal */}
      <ApartmentModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, apartment: null })}
        onSubmit={handleCreateOrUpdate}
        apartment={modalState.apartment}
        isSaving={isSaving}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, apartmentId: null, title: '' })}
        onConfirm={handleDelete}
        title="Delete Demo Property"
        message={`Are you sure you want to delete "${deleteConfirm.title}" from the demo dataset?`}
        confirmText="Yes, Delete"
        isLoading={isSaving}
      />
    </div>
  );
};
