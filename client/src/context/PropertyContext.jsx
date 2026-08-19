import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, getAgents, getProjects } from '../services/api';
import { fallbackApartments, demoAgents, demoProjects, demoServices } from '../data/demoData';

const PropertyContext = createContext(null);

export const PropertyProvider = ({ children }) => {
  const [apartments, setApartments] = useState(fallbackApartments);
  const [agents, setAgents] = useState(demoAgents);
  const [projects, setProjects] = useState(demoProjects);
  const [services] = useState(demoServices);
  const [favorites, setFavorites] = useState([]);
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

  const fetchAgents = useCallback(async () => {
    try {
      const res = await getAgents();
      if (res.success && res.data) {
        setAgents(res.data);
      }
    } catch (err) {
      console.warn('Could not refresh agents:', err.message);
    }
  }, []);

  const fetchProjects = useCallback(async () => {
    try {
      const res = await getProjects();
      if (res.success && res.data) {
        setProjects(res.data);
      }
    } catch (err) {
      console.warn('Could not refresh projects:', err.message);
    }
  }, []);

  const toggleFavorite = useCallback((propertyId) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId) 
        : [...prev, propertyId]
    );
  }, []);

  const isFavorite = useCallback((propertyId) => {
    return favorites.includes(propertyId);
  }, [favorites]);

  useEffect(() => {
    fetchApartments();
    fetchStats();
    fetchAgents();
    fetchProjects();
  }, [fetchApartments, fetchStats, fetchAgents, fetchProjects]);

  return (
    <PropertyContext.Provider
      value={{
        apartments,
        properties: apartments,
        agents,
        projects,
        services,
        favorites,
        stats,
        isLoading,
        loading: isLoading,
        error,
        fetchApartments,
        fetchProperties: fetchApartments,
        fetchStats,
        fetchAgents,
        fetchProjects,
        toggleFavorite,
        isFavorite
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export { PropertyContext };

export const useProperties = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return context;
};
