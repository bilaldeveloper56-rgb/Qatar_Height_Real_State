import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { fallbackApartments } from '../data/demoData';

const PropertyContext = createContext(null);

export const PropertyProvider = ({ children }) => {
  const [apartments, setApartments] = useState(fallbackApartments);
  const [stats, setStats] = useState({
    totalApartments: 6,
    availableApartments: 4,
    reservedApartments: 1,
    soldApartments: 1,
    newEnquiries: 3
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchApartments = useCallback(async (filters = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.getApartments(filters);
      if (res.success && res.data) {
        setApartments(res.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.getStats();
      if (res.success && res.data) {
        setStats(res.data);
      }
    } catch (err) {
      console.warn('Could not refresh stats:', err.message);
    }
  }, []);

  useEffect(() => {
    fetchApartments();
    fetchStats();
  }, [fetchApartments, fetchStats]);

  return (
    <PropertyContext.Provider
      value={{
        apartments,
        stats,
        isLoading,
        error,
        fetchApartments,
        fetchStats
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return context;
};
