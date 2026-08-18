import React, { useState, useEffect } from 'react';
import {
  Settings,
  Database,
  ShieldAlert,
  RotateCcw,
  CheckCircle2,
  Server,
  Key,
  Info,
  Loader2
} from 'lucide-react';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { api } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { useProperties } from '../../context/PropertyContext';

export const AdminSettings = () => {
  const { showNotification } = useNotification();
  const { fetchApartments, fetchStats } = useProperties();

  const [settings, setSettings] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const loadSettings = async () => {
    setIsLoading(true);
    try {
      const res = await api.getSettings();
      if (res.success && res.data) {
        setSettings(res.data);
      }
    } catch (err) {
      console.warn('Settings load warning:', err.message);
      // Fallback display
      setSettings({
        application: 'Qatar Heights Luxury Real Estate MERN Demo',
        version: '1.0.0',
        environment: 'development',
        database: { mode: 'demo', connected: true, isDemo: true },
        demoModeActive: true,
        disclaimerNotice: 'Concept Demo — Not the Official Qatar Heights Website.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleResetDemoData = async () => {
    setIsResetting(true);
    try {
      const res = await api.resetDemoData();
      showNotification(res.message || 'Demo dataset reset to initial baseline!', 'success');
      setIsResetConfirmOpen(false);
      fetchApartments();
      fetchStats();
      loadSettings();
    } catch (err) {
      showNotification(err.message || 'Failed to reset demo dataset', 'error');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-emerald-950">
          System Diagnostics & Settings
        </h2>
        <p className="text-xs text-charcoal-500 mt-0.5">
          Inspect database connectivity modes, API health status, and demo reset controls.
        </p>
      </div>

      {isLoading ? (
        <div className="py-20 text-center flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-gold-600 animate-spin mb-3" />
          <p className="text-xs text-charcoal-600">Loading system settings...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* 1. Database & Architecture Status */}
          <div className="bg-white rounded-sm border border-cream-300 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-cream-200">
              <Database className="w-5 h-5 text-gold-700" />
              <h3 className="font-serif text-base font-bold text-emerald-950">
                Database Engine & Persistence
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 bg-cream-50 rounded border border-cream-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-charcoal-400 block">
                  Active Database Mode
                </span>
                <span className="font-bold text-emerald-900 text-sm capitalize">
                  {settings?.database?.mode || 'Demo In-Memory Engine'}
                </span>
                <span className="text-[11px] text-charcoal-500 block">
                  Configured via explicit DATABASE_MODE environment setting.
                </span>
              </div>

              <div className="p-3.5 bg-cream-50 rounded border border-cream-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-charcoal-400 block">
                  Data Safety Tagging
                </span>
                <span className="font-bold text-emerald-900 text-sm">
                  isDemo: true (Enforced)
                </span>
                <span className="text-[11px] text-charcoal-500 block">
                  All seed records and incoming demo leads are tagged to prevent confusion.
                </span>
              </div>
            </div>
          </div>

          {/* 2. Compliance & Disclaimer Configuration */}
          <div className="bg-white rounded-sm border border-cream-300 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-cream-200">
              <ShieldAlert className="w-5 h-5 text-gold-700" />
              <h3 className="font-serif text-base font-bold text-emerald-950">
                Compliance & Legal Safeguards
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-amber-50 rounded border border-amber-200 space-y-1 text-amber-950">
                <strong className="block text-amber-900 text-xs">Active Mandatory Disclaimer:</strong>
                <p className="italic">"{settings?.disclaimerNotice || 'Concept Demo — Not the Official Qatar Heights Website.'}"</p>
              </div>

              <div className="p-3.5 bg-cream-50 rounded border border-cream-200 text-charcoal-700 leading-relaxed">
                <strong>Management Publication Clause:</strong> Project information, apartment availability, pricing, amenities and contact details must be verified and approved by Qatar Heights management before publication.
              </div>
            </div>
          </div>

          {/* 3. Controlled Development Demo Reset */}
          <div className="bg-white rounded-sm border border-red-200 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-cream-200">
              <div className="flex items-center gap-2.5">
                <RotateCcw className="w-5 h-5 text-red-700" />
                <h3 className="font-serif text-base font-bold text-emerald-950">
                  Development Demo Data Reset
                </h3>
              </div>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-red-100 text-red-800 border border-red-300">
                Authorized Admin Only
              </span>
            </div>

            <p className="text-xs text-charcoal-600 leading-relaxed">
              Reset all demo apartments, customer leads, and gallery entries back to the clean initial seed baseline.
            </p>

            <div className="p-3 bg-cream-100 rounded text-xs text-charcoal-600 flex items-start gap-2 border border-cream-200">
              <Info className="w-4 h-4 text-charcoal-500 shrink-0 mt-0.5" />
              <span>
                <strong>Security Guard:</strong> This reset endpoint strictly enforces <code className="text-emerald-900 font-mono">DEMO_MODE=true</code> and requires verified Admin JWT Authorization. It is permanently locked out in production environments.
              </span>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(true)}
                className="px-4 py-2.5 bg-red-700 hover:bg-red-800 text-white font-semibold text-xs rounded flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Database to Initial State</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      <ConfirmModal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        onConfirm={handleResetDemoData}
        title="Reset Demo Dataset"
        message="Are you sure you want to reset all apartments, demo leads, and photos to the original demonstration baseline?"
        confirmText="Yes, Reset Baseline"
        isDestructive={true}
        isLoading={isResetting}
      />
    </div>
  );
};
