import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { 
  Stethoscope, Calendar, Clock, Pill, FileText, Sparkles, LogOut 
} from 'lucide-react';
import { HeartIcon } from '../../components/layout/Sidebar';

const doctorNav = [
  { label: 'Consultation Desk', path: '/doctor/dashboard', Icon: Stethoscope },
  { label: 'My Appointments', path: '/doctor/schedule', Icon: Calendar },
  { label: 'Active Patient Queue', path: '/doctor/queue', Icon: Clock },
  { label: 'Write Prescription', path: '/doctor/prescriptions', Icon: Pill },
  { label: 'Generate Reports', path: '/doctor/reports', Icon: FileText },
];

function DoctorLayout() {
  return (
    <div className="app-shell doctor-portal">
      {/* Sidebar Desktop */}
      <aside className="sidebar doctor-sidebar">
        <Link className="brand" to="/doctor/dashboard">
          <span className="brand-mark"><HeartIcon /></span>
          <span>Care<span>Sync</span></span>
        </Link>

        <nav className="side-nav">
          <p className="eyebrow">DOCTOR WORKSPACE</p>
          {doctorNav.map(({ label, path, Icon }) => (
            <NavLink key={path} to={path}>
              <Icon className="nav-icon" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="avatar-status-wrap">
            <span className="avatar">AS</span>
            <i className="online-pulse-dot" />
          </div>
          <div>
            <strong>Dr. Aarav Sharma</strong>
            <small>Senior Physician (M.D.)</small>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="app-content">
        <header className="app-header">
          <div className="header-left">
            <div className="header-greeting">
              <span className="greeting-date">DOCTOR CLINICAL DESK</span>
              <strong className="greeting-text">Welcome back, Dr. Aarav Sharma <Sparkles className="sparkle-icon" /></strong>
            </div>
          </div>

          {/* User Status Bar & Logout */}
          <div className="header-actions">
            <div className="header-user-profile">
              <div className="header-avatar">AS</div>
              <div className="header-user-info">
                <span className="user-name">Dr. Aarav</span>
                <span className="user-role">Senior Physician</span>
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

export default DoctorLayout;
