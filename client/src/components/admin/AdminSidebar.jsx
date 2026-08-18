import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Inbox,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminSidebar = ({ isOpen, onClose }) => {
  const { logout, adminUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
    { name: 'Apartments', path: '/admin/apartments', icon: Building2 },
    { name: 'Enquiries', path: '/admin/enquiries', icon: Inbox },
    { name: 'Gallery', path: '/admin/gallery', icon: ImageIcon },
    { name: 'Settings & System', path: '/admin/settings', icon: Settings }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-charcoal-950/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-emerald-950 text-cream-100 border-r border-emerald-900/80 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand & Close on Mobile */}
          <div className="p-5 border-b border-emerald-900/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-gold-600 flex items-center justify-center text-emerald-950 font-bold shadow-md">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-sm font-bold tracking-widest text-cream-50 uppercase block">
                  Admin Portal
                </span>
                <span className="text-[10px] tracking-wider uppercase text-gold-400 font-medium">
                  Qatar Heights Demo
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded text-cream-400 hover:text-white lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-400/80">
              Management
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-sm text-xs font-medium tracking-wide transition-all ${
                      isActive
                        ? 'bg-gold-500 text-emerald-950 font-semibold shadow-sm'
                        : 'text-cream-200 hover:bg-emerald-900/60 hover:text-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Profile & Actions */}
        <div className="p-4 border-t border-emerald-900/80 space-y-3">
          <div className="p-2.5 rounded bg-emerald-900/40 border border-emerald-800/40 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold-500/20 text-gold-300 flex items-center justify-center font-bold text-xs">
              {adminUser?.name ? adminUser.name[0] : 'A'}
            </div>
            <div className="overflow-hidden">
              <span className="text-xs font-semibold text-cream-100 block truncate">
                {adminUser?.name || 'Administrator'}
              </span>
              <span className="text-[10px] text-cream-400 truncate block">
                {adminUser?.email || 'admin@qatarheights.demo'}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded text-xs text-gold-300 hover:text-white hover:bg-emerald-900/60 transition-colors"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Public Website</span>
              </span>
            </a>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-between px-3 py-2 rounded text-xs text-red-300 hover:text-red-200 hover:bg-red-950/40 transition-colors"
            >
              <span className="flex items-center gap-2">
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
