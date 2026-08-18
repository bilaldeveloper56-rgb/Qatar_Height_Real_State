import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle,
  Clock,
  Inbox,
  ArrowUpRight,
  Plus,
  ShieldAlert,
  Loader2,
  User,
  ExternalLink
} from 'lucide-react';
import { StatCard } from '../../components/admin/StatCard';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { ApartmentModal } from '../../components/admin/ApartmentModal';
import { EnquiryViewModal } from '../../components/admin/EnquiryViewModal';
import { api } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { useProperties } from '../../context/PropertyContext';

export const AdminDashboard = () => {
  const { showNotification } = useNotification();
  const { fetchApartments, fetchStats } = useProperties();

  const [stats, setStats] = useState({
    totalApartments: 0,
    availableApartments: 0,
    reservedApartments: 0,
    soldApartments: 0,
    newEnquiries: 0,
    totalEnquiries: 0
  });

  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [apartments, setApartments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [statsRes, enqRes, aptRes] = await Promise.all([
        api.getStats(),
        api.getEnquiries({ limit: 5 }),
        api.getApartments({ limit: 5 })
      ]);

      if (statsRes.success) setStats(statsRes.data);
      if (enqRes.success) setRecentEnquiries(enqRes.data);
      if (aptRes.success) setApartments(aptRes.data);
    } catch (err) {
      console.warn('Dashboard data fetch warning:', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleCreateApartment = async (formData) => {
    setIsSaving(true);
    try {
      const res = await api.createApartment(formData);
      showNotification('Demo apartment created successfully!', 'success');
      setIsAddModalOpen(false);
      loadDashboardData();
      fetchApartments();
      fetchStats();
    } catch (err) {
      showNotification(err.message || 'Failed to create apartment', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdateEnquiryStatus = async (id, newStatus) => {
    try {
      await api.updateEnquiryStatus(id, newStatus);
      showNotification(`Enquiry updated to '${newStatus}'`, 'success');
      setIsEnquiryModalOpen(false);
      loadDashboardData();
      fetchStats();
    } catch (err) {
      showNotification(err.message || 'Failed to update status', 'error');
    }
  };

  const handleViewEnquiry = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setIsEnquiryModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-emerald-950 text-cream-100 p-6 sm:p-8 rounded-sm shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 border border-emerald-900">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-400">
              MERN Stack Management Suite
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-gold-500/20 text-gold-300 border border-gold-500/40">
              DEMO MODE
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Qatar Heights Property Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-cream-300/80 max-w-xl">
            Live management of apartment inventory, customer enquiry records, and project assets. All apartment, availability, and enquiry records shown here are demonstration data.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-gold-600 hover:bg-gold-500 text-emerald-950 font-semibold text-xs rounded flex items-center gap-2 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Demo Apartment</span>
          </button>

          <Link
            to="/admin/enquiries"
            className="px-4 py-2.5 bg-emerald-900 hover:bg-emerald-800 text-cream-100 font-semibold text-xs rounded flex items-center gap-2 border border-emerald-700 transition-all"
          >
            <Inbox className="w-4 h-4 text-gold-400" />
            <span>View Enquiries</span>
          </Link>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
        <StatCard
          title="Total Demo Units"
          value={stats.totalApartments}
          icon={Building2}
          subtitle="Inventory records"
          color="gold"
        />
        <StatCard
          title="Available Units"
          value={stats.availableApartments}
          icon={CheckCircle}
          subtitle="Open for demo booking"
          color="emerald"
        />
        <StatCard
          title="Reserved Units"
          value={stats.reservedApartments}
          icon={Clock}
          subtitle="Demo reservations"
          color="amber"
        />
        <StatCard
          title="Sold Units"
          value={stats.soldApartments}
          icon={Building2}
          subtitle="Demo closed units"
          color="slate"
        />
        <StatCard
          title="New Enquiries"
          value={stats.newEnquiries}
          icon={Inbox}
          subtitle="Awaiting response"
          color="emerald"
        />
      </div>

      {/* Main Grid: Recent Enquiries & Inventory Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Recent Enquiries (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-sm border border-cream-300 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-cream-200">
            <div>
              <h3 className="font-serif text-lg font-bold text-emerald-950">
                Recent Customer Enquiries
              </h3>
              <span className="text-xs text-charcoal-500">Live incoming demo leads</span>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-xs font-semibold text-emerald-900 hover:text-gold-700 flex items-center gap-1"
            >
              <span>View All ({stats.totalEnquiries})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="py-12 text-center text-xs text-charcoal-500">Loading enquiries...</div>
          ) : recentEnquiries.length === 0 ? (
            <div className="py-8 text-center text-xs text-charcoal-500">No enquiries recorded yet.</div>
          ) : (
            <div className="divide-y divide-cream-200">
              {recentEnquiries.map((enq) => (
                <div
                  key={enq.id || enq._id}
                  className="py-3.5 flex items-center justify-between gap-4 hover:bg-cream-50/70 px-2 rounded transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-8 h-8 rounded bg-gold-500/15 text-gold-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-charcoal-900 truncate">
                          {enq.name}
                        </span>
                        <span className="text-[10px] text-charcoal-400">•</span>
                        <span className="text-[11px] text-emerald-900 font-medium">
                          {enq.apartmentType}
                        </span>
                      </div>
                      <p className="text-xs text-charcoal-600 truncate max-w-sm mt-0.5">
                        {enq.message}
                      </p>
                      <span className="text-[10px] text-charcoal-400 block mt-0.5">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Badge
                      variant={
                        enq.status === 'New'
                          ? 'available'
                          : enq.status === 'Contacted'
                          ? 'gold'
                          : enq.status === 'Follow-up'
                          ? 'reserved'
                          : 'neutral'
                      }
                      size="xs"
                    >
                      {enq.status}
                    </Badge>
                    <button
                      onClick={() => handleViewEnquiry(enq)}
                      className="px-2.5 py-1 text-xs font-semibold bg-cream-100 hover:bg-cream-200 text-charcoal-800 rounded border border-cream-300"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Apartment List Preview (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-sm border border-cream-300 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-cream-200">
            <div>
              <h3 className="font-serif text-lg font-bold text-emerald-950">
                Apartment Inventory
              </h3>
              <span className="text-xs text-charcoal-500">Live units summary</span>
            </div>
            <Link
              to="/admin/apartments"
              className="text-xs font-semibold text-emerald-900 hover:text-gold-700 flex items-center gap-1"
            >
              <span>Manage ({stats.totalApartments})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {apartments.slice(0, 4).map((apt) => (
              <div
                key={apt.id || apt._id}
                className="p-3 rounded bg-cream-50 border border-cream-200 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="text-xs font-bold text-emerald-950 block truncate">
                    {apt.title}
                  </span>
                  <div className="text-[11px] text-charcoal-500 flex items-center gap-2 mt-0.5">
                    <span>{apt.type}</span>
                    <span>•</span>
                    <span>Floor {apt.floor}</span>
                  </div>
                </div>

                <Badge
                  variant={
                    apt.status === 'Available'
                      ? 'available'
                      : apt.status === 'Reserved'
                      ? 'reserved'
                      : 'sold'
                  }
                  size="xs"
                >
                  {apt.status}
                </Badge>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-cream-200">
            <Link
              to="/admin/apartments"
              className="w-full py-2 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-semibold rounded flex items-center justify-center gap-2 transition-colors"
            >
              <Building2 className="w-3.5 h-3.5 text-gold-400" />
              <span>Open Inventory Manager</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ApartmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleCreateApartment}
        isSaving={isSaving}
      />

      <EnquiryViewModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        enquiry={selectedEnquiry}
        onStatusChange={handleUpdateEnquiryStatus}
      />
    </div>
  );
};
