/**
 * Centralized, Robust API Client for ZamunG Kor Real Estate Demo
 * 
 * Guarantees:
 * - Safe response parsing without "Unexpected end of JSON input" crashes
 * - Explicit HTTP status code handling (2xx, 400, 401, 403, 404, 429, 500)
 * - Informative user-friendly error messages
 * - Graceful client-side demo fallback for uninterrupted presentations
 */

import { fallbackApartments, fallbackAmenities, fallbackGallery } from '../data/demoData';

// Environment-aware API Base URL:
// In production on Vercel, VITE_API_URL points to https://YOUR-RENDER-BACKEND.onrender.com/api
// In local development, defaults to '/api' (proxied by Vite to http://localhost:5000)
const RAW_API_URL = import.meta.env.VITE_API_URL;
const BASE_URL = RAW_API_URL ? RAW_API_URL.replace(/\/+$/, '') : '/api';

// In-memory mutable fallback store for offline preview resilience
let localApartments = JSON.parse(JSON.stringify(fallbackApartments));
let localAmenities = JSON.parse(JSON.stringify(fallbackAmenities));
let localGallery = JSON.parse(JSON.stringify(fallbackGallery));
let localEnquiries = [
  {
    id: "enq-101",
    _id: "enq-101",
    name: "Demo Lead — Tariq Khan",
    phone: "+92 300 0000001",
    email: "tariq.demo@example.com",
    apartmentType: "2 Bedroom",
    apartmentId: "apt-201",
    message: "Interested in receiving the official brochure and floor plans for a 2-bedroom unit when available.",
    status: "New",
    isDemo: true,
    createdAt: new Date("2026-02-14T09:30:00Z")
  },
  {
    id: "enq-102",
    _id: "enq-102",
    name: "Demo Lead — Dr. Ayesha Siddiqui",
    phone: "+92 321 0000002",
    email: "ayesha.demo@example.com",
    apartmentType: "3 Bedroom",
    apartmentId: "apt-301",
    message: "Looking for family accommodation near Danish Abad / University Town corridor. Please notify when booking opens.",
    status: "Contacted",
    isDemo: true,
    createdAt: new Date("2026-02-15T14:15:00Z")
  },
  {
    id: "enq-103",
    _id: "enq-103",
    name: "Demo Lead — Usman Afridi",
    phone: "+92 333 0000003",
    email: "usman.demo@example.com",
    apartmentType: "1 Bedroom",
    apartmentId: "apt-102",
    message: "Requesting schedule for potential site visit and details regarding covered parking provisions.",
    status: "Follow-up",
    isDemo: true,
    createdAt: new Date("2026-02-17T11:45:00Z")
  }
];

/**
 * Universal safe fetch wrapper that handles network drops, invalid JSON, and status codes
 */
const fetchJson = async (endpoint, options = {}) => {
  let cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (BASE_URL.endsWith('/api') && cleanEndpoint.startsWith('/api/')) {
    cleanEndpoint = cleanEndpoint.substring(4);
  }
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${cleanEndpoint}`;

  const defaultHeaders = {
    'Content-Type': 'application/json'
  };

  const token = localStorage.getItem('zamungkor_admin_token');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const mergedHeaders = {
    ...defaultHeaders,
    ...(options.headers || {})
  };

  let res;
  try {
    res = await fetch(url, {
      ...options,
      headers: mergedHeaders
    });
  } catch (networkErr) {
    if (import.meta.env?.DEV) {
      console.warn(`[API Network Error on ${endpoint}]:`, networkErr.message);
    }
    return {
      ok: false,
      status: 0,
      isNetworkError: true,
      error: networkErr.message,
      message: 'Unable to connect to the backend server. Please verify that the API server is running.'
    };
  }

  // Safely read response text
  let rawText = '';
  try {
    rawText = await res.text();
  } catch (readErr) {
    rawText = '';
  }

  // Parse JSON safely
  let json = null;
  if (rawText && rawText.trim().length > 0) {
    try {
      json = JSON.parse(rawText);
    } catch (e) {
      if (import.meta.env?.DEV) {
        console.warn(`[Non-JSON Response from ${endpoint}]:`, rawText.slice(0, 150));
      }
      json = null;
    }
  }

  // Handle successful 2xx responses
  if (res.ok) {
    return {
      ok: true,
      status: res.status,
      data: json?.data !== undefined ? json.data : (json || {}),
      raw: json || { success: true },
      pagination: json?.pagination,
      message: json?.message || 'Success'
    };
  }

  // Handle 4xx & 5xx error responses
  let errorMessage = json?.message || json?.error;
  if (!errorMessage && json?.errors && Array.isArray(json.errors)) {
    errorMessage = json.errors.join(', ');
  }

  if (!errorMessage) {
    if (res.status === 400) errorMessage = 'Invalid request parameters. Please verify your input.';
    else if (res.status === 401) errorMessage = 'Invalid email or password credentials.';
    else if (res.status === 403) errorMessage = 'Access forbidden: You do not have administrator permissions.';
    else if (res.status === 404) errorMessage = 'The requested resource was not found on the server.';
    else if (res.status === 429) errorMessage = 'Too many requests. Please wait a few moments and try again.';
    else if (res.status >= 500) errorMessage = 'The server is temporarily unavailable. Please try again later.';
    else errorMessage = `Request failed with status ${res.status}`;
  }

  return {
    ok: false,
    status: res.status,
    message: errorMessage,
    errors: json?.errors || [],
    data: json?.data || null,
    raw: json
  };
};

export const api = {
  // ================= APARTMENTS =================
  async getApartments(params = {}) {
    const query = new URLSearchParams(params).toString();
    const endpoint = query ? `/apartments?${query}` : '/apartments';
    const res = await fetchJson(endpoint);

    if (res.ok && res.raw?.success && Array.isArray(res.data)) {
      return res.raw;
    }

    // Client fallback filter
    let items = [...localApartments];
    if (params.type && params.type !== 'All') {
      items = items.filter(a => a.type.toLowerCase() === params.type.toLowerCase());
    }
    if (params.bedrooms !== undefined && params.bedrooms !== 'All' && params.bedrooms !== '') {
      items = items.filter(a => a.bedrooms === Number(params.bedrooms));
    }
    if (params.status && params.status !== 'All') {
      items = items.filter(a => a.status.toLowerCase() === params.status.toLowerCase());
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      items = items.filter(a => a.title.toLowerCase().includes(q) || (a.description && a.description.toLowerCase().includes(q)));
    }

    if (params.sort === 'floor_asc') items.sort((a, b) => a.floor - b.floor);
    else if (params.sort === 'floor_desc') items.sort((a, b) => b.floor - a.floor);
    else if (params.sort === 'bedrooms_desc') items.sort((a, b) => b.bedrooms - a.bedrooms);
    else if (params.sort === 'bedrooms_asc') items.sort((a, b) => a.bedrooms - b.bedrooms);

    return {
      success: true,
      data: items,
      pagination: { page: 1, limit: items.length, total: items.length, totalPages: 1 },
      isDemo: true,
      disclaimer: 'Demo listings — all pricing, availability, and specs subject to official verification.'
    };
  },

  async getApartmentById(id) {
    const res = await fetchJson(`/apartments/${id}`);
    if (res.ok && res.raw?.success && res.data) {
      return res.raw;
    }

    const item = localApartments.find(a => a.id === id || a._id === id);
    if (item) {
      return { success: true, data: item, isDemo: true };
    }
    throw new Error(res.message || `Apartment with ID '${id}' not found`);
  },

  async createApartment(apartmentData) {
    const res = await fetchJson('/apartments', {
      method: 'POST',
      body: JSON.stringify(apartmentData)
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    if (res.isNetworkError) {
      const newId = `apt-${Date.now().toString().slice(-4)}`;
      const newRecord = {
        _id: newId,
        id: newId,
        ...apartmentData,
        isDemo: true,
        createdAt: new Date().toISOString()
      };
      localApartments.unshift(newRecord);
      return { success: true, data: newRecord, message: 'Demo apartment created locally' };
    }

    throw new Error(res.message || 'Failed to create apartment');
  },

  async updateApartment(id, apartmentData) {
    const res = await fetchJson(`/apartments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(apartmentData)
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    if (res.isNetworkError) {
      const idx = localApartments.findIndex(a => a.id === id || a._id === id);
      if (idx !== -1) {
        localApartments[idx] = { ...localApartments[idx], ...apartmentData };
        return { success: true, data: localApartments[idx], message: 'Demo apartment updated locally' };
      }
    }

    throw new Error(res.message || 'Failed to update apartment');
  },

  async deleteApartment(id) {
    const res = await fetchJson(`/apartments/${id}`, {
      method: 'DELETE'
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    if (res.isNetworkError) {
      localApartments = localApartments.filter(a => a.id !== id && a._id !== id);
      return { success: true, message: 'Demo apartment removed locally' };
    }

    throw new Error(res.message || 'Failed to delete apartment');
  },

  // ================= ENQUIRIES =================
  async submitEnquiry(enquiryData) {
    const res = await fetchJson('/enquiries', {
      method: 'POST',
      body: JSON.stringify(enquiryData)
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    if (res.isNetworkError) {
      const newId = `enq-${Date.now().toString().slice(-4)}`;
      const newRecord = {
        _id: newId,
        id: newId,
        ...enquiryData,
        status: 'New',
        isDemo: true,
        createdAt: new Date().toISOString()
      };
      localEnquiries.unshift(newRecord);
      return {
        success: true,
        data: newRecord,
        message: 'Your enquiry has been received in our demo system. An advisor will contact you shortly.'
      };
    }

    throw new Error(res.message || 'Failed to submit enquiry');
  },

  async getEnquiries(params = {}) {
    const query = new URLSearchParams(params).toString();
    const endpoint = query ? `/enquiries?${query}` : '/enquiries';
    const res = await fetchJson(endpoint);

    if (res.ok && res.raw?.success && Array.isArray(res.data)) {
      return res.raw;
    }

    let items = [...localEnquiries];
    if (params.status && params.status !== 'All') {
      items = items.filter(e => e.status.toLowerCase() === params.status.toLowerCase());
    }

    return {
      success: true,
      data: items,
      pagination: { page: 1, limit: items.length, total: items.length, totalPages: 1 },
      isDemo: true
    };
  },

  async updateEnquiryStatus(id, status) {
    const res = await fetchJson(`/enquiries/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    if (res.isNetworkError) {
      const idx = localEnquiries.findIndex(e => e.id === id || e._id === id);
      if (idx !== -1) {
        localEnquiries[idx].status = status;
        return { success: true, data: localEnquiries[idx], message: `Enquiry status updated to '${status}'` };
      }
    }

    throw new Error(res.message || 'Failed to update enquiry status');
  },

  async deleteEnquiry(id) {
    const res = await fetchJson(`/enquiries/${id}`, {
      method: 'DELETE'
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    if (res.isNetworkError) {
      localEnquiries = localEnquiries.filter(e => e.id !== id && e._id !== id);
      return { success: true, message: 'Demo enquiry removed locally' };
    }

    throw new Error(res.message || 'Failed to delete enquiry');
  },

  // ================= AMENITIES =================
  async getAmenities() {
    const res = await fetchJson('/amenities');
    if (res.ok && res.raw?.success && Array.isArray(res.data)) {
      return res.raw;
    }
    return { success: true, data: localAmenities, isDemo: true };
  },

  // ================= GALLERY =================
  async getGallery(category) {
    const endpoint = category && category !== 'All' ? `/gallery?category=${encodeURIComponent(category)}` : '/gallery';
    const res = await fetchJson(endpoint);

    if (res.ok && res.raw?.success && Array.isArray(res.data)) {
      return res.raw;
    }

    let items = [...localGallery];
    if (category && category !== 'All') {
      items = items.filter(g => g.category.toLowerCase() === category.toLowerCase());
    }
    return { success: true, data: items, isDemo: true };
  },

  async addGalleryItem(itemData) {
    const res = await fetchJson('/gallery', {
      method: 'POST',
      body: JSON.stringify(itemData)
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    if (res.isNetworkError) {
      const newId = `gal-${Date.now().toString().slice(-4)}`;
      const newRecord = { _id: newId, id: newId, ...itemData, isDemo: true };
      localGallery.unshift(newRecord);
      return { success: true, data: newRecord, message: 'Demo photo added locally' };
    }

    throw new Error(res.message || 'Failed to add gallery photo');
  },

  async deleteGalleryItem(id) {
    const res = await fetchJson(`/gallery/${id}`, {
      method: 'DELETE'
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    if (res.isNetworkError) {
      localGallery = localGallery.filter(g => g.id !== id && g._id !== id);
      return { success: true, message: 'Demo photo removed locally' };
    }

    throw new Error(res.message || 'Failed to delete gallery photo');
  },

  // ================= DASHBOARD STATS =================
  async getStats() {
    const res = await fetchJson('/stats');
    if (res.ok && res.raw?.success && res.data) {
      return res.raw;
    }

    return {
      success: true,
      data: {
        totalApartments: localApartments.length,
        availableApartments: localApartments.filter(a => a.status === 'Available').length,
        reservedApartments: localApartments.filter(a => a.status === 'Reserved').length,
        soldApartments: localApartments.filter(a => a.status === 'Sold').length,
        newEnquiries: localEnquiries.filter(e => e.status === 'New').length,
        totalEnquiries: localEnquiries.length,
        isDemo: true
      }
    };
  },

  // ================= AUTH =================
  async login(email, password) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    const res = await fetchJson('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: cleanEmail, password: cleanPass })
    });

    if (res.ok && res.raw?.success && res.data?.token) {
      return res.raw;
    }

    // If server is offline or proxy failed, provide seamless fallback for default demo admin
    if (res.isNetworkError || res.status === 0 || res.status >= 500) {
      if (cleanEmail === 'admin@zamungkor.demo' && cleanPass === 'ZamunGKor2026!') {
        const demoSession = {
          id: 'admin-001',
          name: 'ZamunG Kor Admin Demo',
          email: 'admin@zamungkor.demo',
          role: 'superadmin',
          isDemo: true,
          token: 'demo-local-session-jwt-token'
        };
        return {
          success: true,
          data: demoSession,
          message: 'Authenticated in local demo fallback mode'
        };
      }
    }

    throw new Error(res.message || 'Invalid email or password credentials');
  },

  async getMe() {
    const token = localStorage.getItem('zamungkor_admin_token');
    if (!token) throw new Error('No authentication token found');

    if (token === 'demo-local-session-jwt-token') {
      return {
        success: true,
        data: {
          id: 'admin-001',
          name: 'ZamunG Kor Admin Demo',
          email: 'admin@zamungkor.demo',
          role: 'superadmin',
          isDemo: true
        }
      };
    }

    const res = await fetchJson('/auth/me');
    if (res.ok && res.raw?.success && res.data) {
      return res.raw;
    }

    if (res.isNetworkError) {
      return {
        success: true,
        data: {
          id: 'admin-001',
          name: 'ZamunG Kor Admin Demo',
          email: 'admin@zamungkor.demo',
          role: 'superadmin',
          isDemo: true
        }
      };
    }

    throw new Error(res.message || 'Session expired. Please sign in again.');
  },

  // ================= ADMIN SETTINGS & RESET =================
  async getSettings() {
    const res = await fetchJson('/admin/settings');
    if (res.ok && res.raw?.success && res.data) {
      return res.raw;
    }

    return {
      success: true,
      data: {
        application: 'ZamunG Kor Luxury Real Estate MERN Demo',
        version: '1.0.0',
        environment: 'development',
        database: { mode: 'demo', connected: true, isDemo: true },
        demoModeActive: true,
        disclaimerNotice: 'Concept Demo — Not the Official ZamunG Kor Website.',
        complianceNote: 'Project information, property availability, pricing, amenities and contact details must be verified and approved by ZamunG Kor management before publication.'
      }
    };
  },

  async resetDemoData() {
    const res = await fetchJson('/admin/reset-demo', {
      method: 'POST'
    });

    if (res.ok && res.raw?.success) {
      return res.raw;
    }

    localApartments = JSON.parse(JSON.stringify(fallbackApartments));
    localAmenities = JSON.parse(JSON.stringify(fallbackAmenities));
    localGallery = JSON.parse(JSON.stringify(fallbackGallery));
    localEnquiries = [];

    return {
      success: true,
      message: 'Demo dataset successfully reset to default baseline.'
    };
  },

  // ================= PROPERTIES ALIASES =================
  getProperties(params) {
    return this.getApartments(params);
  },
  getPropertyById(id) {
    return this.getApartmentById(id);
  },
  createProperty(data) {
    return this.createApartment(data);
  },
  updateProperty(id, data) {
    return this.updateApartment(id, data);
  },
  deleteProperty(id) {
    return this.deleteApartment(id);
  },
  getAgents() {
    return getAgents();
  },
  getProjects() {
    return getProjects();
  }
};

export const getAgents = () => fetchJson('/agents');
export const getProjects = () => fetchJson('/projects');
