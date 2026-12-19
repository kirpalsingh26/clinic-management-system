import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { 
  CalendarPlus, Calendar, Pill, FileText, CreditCard, 
  Sparkles, LayoutDashboard, LogOut 
} from 'lucide-react';
import { HeartIcon } from '../../components/layout/Sidebar';

const patientNav = [
  { label: 'Health Dashboard', path: '/patient/dashboard', Icon: LayoutDashboard },
  { label: 'Book Appointment', path: '/patient/book', Icon: CalendarPlus },
  { label: 'My Appointments', path: '/patient/appointments', Icon: Calendar },
  { label: 'My Prescriptions', path: '/patient/prescriptions', Icon: Pill },
  { label: 'My Medical Reports', path: '/patient/reports', Icon: FileText },
  { label: 'My Invoices & Receipts', path: '/patient/invoices', Icon: CreditCard },
];

function PatientLayout() {
  return (
    <div className="app-shell patient-portal">
      {/* Sidebar Desktop */}
      <aside className="sidebar patient-sidebar">
        <Link className="brand" to="/patient/dashboard">
          <span className="brand-mark"><HeartIcon /></span>
          <span>Care<span>Sync</span></span>
        </Link>

        <nav className="side-nav">
          <p className="eyebrow">MY HEALTH PORTAL</p>
          {patientNav.map(({ label, path, Icon }) => (
            <NavLink key={path} to={path}>
              <Icon className="nav-icon" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="avatar-status-wrap">
            <span className="avatar">AP</span>
            <i className="online-pulse-dot" />
          </div>
          <div>
            <strong>Ananya Patel</strong>
            <small>Patient ID: #PT-1001</small>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="app-content">
        <header className="app-header">
          <div className="header-left">
            <div className="header-greeting">
              <span className="greeting-date">PATIENT HEALTH PORTAL</span>
              <strong className="greeting-text">Welcome, Ananya Patel <Sparkles className="sparkle-icon" /></strong>
            </div>
          </div>

          {/* User Status Bar & Logout */}
          <div className="header-actions">
            <div className="header-user-profile">
              <div className="header-avatar">AP</div>
              <div className="header-user-info">
                <span className="user-name">Ananya Patel</span>
                <span className="user-role">Patient (#PT-1001)</span>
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

export default PatientLayout;
