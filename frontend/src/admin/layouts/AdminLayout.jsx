import React, { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Stethoscope, Users, Clock, Receipt, Settings, 
  Menu, LogOut 
} from 'lucide-react';
import { HeartIcon } from '../../components/layout/Sidebar';

const adminNav = [
  { label: 'Dashboard', path: '/admin/dashboard', Icon: LayoutDashboard },
  { label: 'Manage Doctors', path: '/admin/doctors', Icon: Stethoscope },
  { label: 'Manage Patients', path: '/admin/patients', Icon: Users },
  { label: 'Clinic Queue', path: '/admin/queue', Icon: Clock },
  { label: 'Billing & Invoices', path: '/admin/billing', Icon: Receipt },
  { label: 'System Settings', path: '/admin/settings', Icon: Settings },
];

function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-shell admin-portal">
      {/* Sidebar Desktop */}
      <aside className="sidebar">
        <Link className="brand" to="/admin/dashboard">
          <span className="brand-mark"><HeartIcon /></span>
          <span>Care<span>Sync</span></span>
        </Link>

        <nav className="side-nav">
          <p className="eyebrow">ADMINISTRATION</p>
          {adminNav.map(({ label, path, Icon }) => (
            <NavLink key={path} to={path}>
              <Icon className="nav-icon" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="avatar-status-wrap">
            <span className="avatar">AD</span>
            <i className="online-pulse-dot" />
          </div>
          <div>
            <strong>System Admin</strong>
            <small>Master Administrator</small>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="app-content">
        <header className="app-header">
          <div className="header-left">
            <button 
              className="menu-button" 
              onClick={() => setMobileOpen(!mobileOpen)} 
              type="button"
            >
              <Menu className="icon-sm" />
            </button>
            <div className="header-greeting">
              <span className="greeting-date">ADMINISTRATION WORKSPACE</span>
              <strong className="greeting-text">CareSync Clinic Master Control</strong>
            </div>
          </div>

          {/* User Status Bar & Logout */}
          <div className="header-actions">
            <div className="header-user-profile">
              <div className="header-avatar">AD</div>
              <div className="header-user-info">
                <span className="user-name">Admin</span>
                <span className="user-role">System Administrator</span>
              </div>
            </div>
            <Link to="/login" className="secondary-button-sm" title="Sign Out">
              <LogOut className="icon-xs inline-icon" /> <span>Exit</span>
            </Link>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
