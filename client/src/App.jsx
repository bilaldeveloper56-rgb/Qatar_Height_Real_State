import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import { AuthProvider } from './context/AuthContext';
import { PropertyProvider } from './context/PropertyContext';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Public Pages (existing)
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

// New Public Pages
import { Properties } from './pages/Properties';
import { PropertyDetails } from './pages/PropertyDetails';
import { Services } from './pages/Services';
import { Agents } from './pages/Agents';
import { Projects } from './pages/Projects';

// Admin Pages
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminApartments } from './pages/admin/AdminApartments';
import { AdminEnquiries } from './pages/admin/AdminEnquiries';
import { AdminGallery } from './pages/admin/AdminGallery';
import { AdminSettings } from './pages/admin/AdminSettings';

export const App = () => {
  return (
    <Router>
      <NotificationProvider>
        <AuthProvider>
          <PropertyProvider>
            <Routes>
              {/* Public Website Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/properties" element={<Properties />} />
                <Route path="/properties/:id" element={<PropertyDetails />} />
                <Route path="/services" element={<Services />} />
                <Route path="/agents" element={<Agents />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />

                {/* Backward-compatibility redirects */}
                <Route path="/apartments" element={<Navigate to="/properties" replace />} />
                <Route path="/apartments/:id" element={<Navigate to="/properties" replace />} />
                <Route path="/amenities" element={<Navigate to="/services" replace />} />
                <Route path="/location" element={<Navigate to="/about" replace />} />

                <Route path="*" element={<NotFound />} />
              </Route>

              {/* Admin Auth Route */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* Protected Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="apartments" element={<AdminApartments />} />
                <Route path="properties" element={<AdminApartments />} />
                <Route path="enquiries" element={<AdminEnquiries />} />
                <Route path="gallery" element={<AdminGallery />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Routes>
          </PropertyProvider>
        </AuthProvider>
      </NotificationProvider>
    </Router>
  );
};

export default App;
