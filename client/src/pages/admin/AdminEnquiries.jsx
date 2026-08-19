import React, { useState, useEffect } from 'react';
import {
  Inbox,
  Search,
  Eye,
  Trash2,
  Phone,
  Mail,
  Loader2,
  CheckCircle,
  Filter
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { EnquiryViewModal } from '../../components/admin/EnquiryViewModal';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { api } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { useProperties } from '../../context/PropertyContext';

export const AdminEnquiries = () => {
  const { showNotification } = useNotification();
  const { fetchStats } = useProperties();

  const [enquiries, setEnquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    enquiryId: null,
    leadName: ''
  });
  const [isUpdating, setIsUpdating] = useState(false);

  const loadEnquiries = async () => {
    setIsLoading(true);
    try {
      const res = await api.getEnquiries({ status: statusFilter });
      if (res.success && res.data) {
        setEnquiries(res.data);
      }
    } catch (err) {
      showNotification(err.message || 'Failed to load enquiries', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, [statusFilter]);

  const handleStatusChange = async (id, newStatus) => {
    setIsUpdating(true);
    try {
      await api.updateEnquiryStatus(id, newStatus);
      showNotification(`Enquiry status updated to '${newStatus}'`, 'success');
      loadEnquiries();
      fetchStats();
      if (selectedEnquiry && (selectedEnquiry.id === id || selectedEnquiry._id === id)) {
        setSelectedEnquiry((prev) => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      showNotification(err.message || 'Failed to update enquiry status', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm.enquiryId) return;
    setIsUpdating(true);
    try {
      await api.deleteEnquiry(deleteConfirm.enquiryId);
      showNotification('Demo enquiry removed successfully.', 'success');
      setDeleteConfirm({ isOpen: false, enquiryId: null, leadName: '' });
      loadEnquiries();
      fetchStats();
    } catch (err) {
      showNotification(err.message || 'Failed to delete enquiry', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      e.name.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      (e.message && e.message.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-emerald-950">
          Customer Enquiries & Leads
        </h2>
        <p className="text-xs text-charcoal-500 mt-0.5">
          Review prospective buyer requests, advance pipeline stages, and manage response records.
        </p>
      </div>

      {/* Filter and Status Tabs */}
      <div className="bg-white p-4 rounded-sm border border-cream-300 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Status Filters */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {['All', 'New', 'Contacted', 'Follow-up', 'Closed'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-all ${
                statusFilter === s
                  ? 'bg-emerald-900 text-white shadow-sm'
                  : 'bg-cream-100 text-charcoal-700 hover:bg-cream-200 border border-cream-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search lead name, email, phone..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-cream-50 border border-cream-300 rounded focus:outline-none focus:ring-1 focus:ring-gold-500"
          />
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-sm border border-cream-300 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-gold-600 animate-spin mb-3" />
            <p className="text-xs text-charcoal-600">Loading customer enquiry records...</p>
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="py-16 text-center text-xs text-charcoal-600">
            No customer enquiries found matching current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream-100/80 text-charcoal-700 uppercase tracking-wider text-[11px] border-b border-cream-300">
                <tr>
                  <th className="py-3 px-4">Prospect Name</th>
                  <th className="py-3 px-4">Contact Info</th>
                  <th className="py-3 px-4">Unit Interest</th>
                  <th className="py-3 px-4">Date Received</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200">
                {filteredEnquiries.map((enq) => {
                  const enqId = enq.id || enq._id;
                  const statusVariant = {
                    New: 'available',
                    Contacted: 'gold',
                    'Follow-up': 'reserved',
                    Closed: 'neutral'
                  }[enq.status] || 'neutral';

                  return (
                    <tr key={enqId} className="hover:bg-cream-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-emerald-950 block">
                          {enq.name}
                        </span>
                        <span className="text-[10px] text-charcoal-400">
                          Demo Lead #{enqId.slice(-6)}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-charcoal-700">
                        <div className="space-y-0.5">
                          <span className="flex items-center gap-1.5 text-xs text-charcoal-800">
                            <Phone className="w-3 h-3 text-gold-700" />
                            {enq.phone}
                          </span>
                          <span className="flex items-center gap-1.5 text-[11px] text-charcoal-500">
                            <Mail className="w-3 h-3 text-gold-700" />
                            {enq.email}
                          </span>
                          {enq.preferredContact && (
                            <span className="block mt-1 text-[10px] font-medium text-emerald-900 bg-emerald-100/50 inline-block px-1.5 py-0.5 rounded">
                              Prefers: {enq.preferredContact}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-medium text-emerald-900">
                        {enq.apartmentType || 'General Enquiry'}
                      </td>

                      <td className="py-3.5 px-4 text-charcoal-600">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </td>

                      <td className="py-3.5 px-4">
                        <select
                          value={enq.status}
                          onChange={(e) => handleStatusChange(enqId, e.target.value)}
                          className="text-xs bg-cream-50 border border-cream-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-gold-500 font-medium"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Follow-up">Follow-up</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setSelectedEnquiry(enq);
                              setIsViewModalOpen(true);
                            }}
                            className="px-2.5 py-1 text-xs font-semibold bg-emerald-900 text-white rounded hover:bg-emerald-800 transition-colors flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            <span>View</span>
                          </button>

                          <button
                            onClick={() =>
                              setDeleteConfirm({
                                isOpen: true,
                                enquiryId: enqId,
                                leadName: enq.name
                              })
                            }
                            className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                            title="Delete Demo Lead"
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

      {/* View Lead Modal */}
      <EnquiryViewModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        enquiry={selectedEnquiry}
        onStatusChange={handleStatusChange}
        isUpdating={isUpdating}
      />

      {/* Delete Lead Modal */}
      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, enquiryId: null, leadName: '' })}
        onConfirm={handleDelete}
        title="Delete Customer Lead"
        message={`Are you sure you want to remove the demo enquiry from "${deleteConfirm.leadName}"?`}
        confirmText="Yes, Delete"
        isLoading={isUpdating}
      />
    </div>
  );
};
