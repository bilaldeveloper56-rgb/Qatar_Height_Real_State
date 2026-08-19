import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { AdminHeader } from '../components/admin/AdminHeader';

export const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = (path) => {
    if (path === '/admin') return 'Dashboard Overview';
    if (path.startsWith('/admin/apartments') || path.startsWith('/admin/properties')) return 'Property Inventory Management';
    if (path.startsWith('/admin/enquiries')) return 'Customer Enquiries & Leads';
    if (path.startsWith('/admin/gallery')) return 'Gallery & Media Management';
    if (path.startsWith('/admin/settings')) return 'System Diagnostics & Settings';
    return 'Admin Management';
  };

  return (
    <div className="min-h-screen bg-[#F4F2EC] flex">
      {/* Sidebar */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <AdminHeader
          title={getPageTitle(location.pathname)}
          onOpenSidebar={() => setSidebarOpen(true)}
        />
        <main className="p-4 sm:p-8 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
