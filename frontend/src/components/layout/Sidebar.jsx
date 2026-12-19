import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Calendar, Stethoscope, Clock, Pill, 
  Receipt, FileText, Settings 
} from 'lucide-react';

export const HeartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="heart-svg">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
  </svg>
);

const navigation = [
  { label: 'Dashboard', path: '/dashboard', Icon: LayoutDashboard },
  { label: 'Patients', path: '/patients', Icon: Users },
  { label: 'Appointments', path: '/appointments', Icon: Calendar },
  { label: 'Doctors', path: '/doctors', Icon: Stethoscope },
  { label: 'Queue', path: '/queue', Icon: Clock },
  { label: 'Prescriptions', path: '/prescriptions', Icon: Pill },
];

const management = [
  { label: 'Billing', path: '/billing', Icon: Receipt },
  { label: 'Reports', path: '/reports', Icon: FileText },
  { label: 'Settings', path: '/settings', Icon: Settings },
];

export function Brand() {
  return (
    <NavLink className="brand" to="/dashboard">
      <span className="brand-mark">
        <HeartIcon />
      </span>
      <span>
        Care<span>Sync</span>
      </span>
    </NavLink>
  );
}

export function NavItems({ onNavigate }) {
  return (
    <nav className="side-nav">
      <p className="eyebrow">CLINIC MENU</p>
      {navigation.map(({ label, path, Icon }) => (
        <NavLink onClick={onNavigate} key={path} to={path}>
          <Icon className="nav-icon" />
          <span>{label}</span>
        </NavLink>
      ))}
      <p className="eyebrow nav-section">MANAGEMENT</p>
      {management.map(({ label, path, Icon }) => (
        <NavLink onClick={onNavigate} key={path} to={path}>
          <Icon className="nav-icon" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand />
      <NavItems />

      <div className="sidebar-user">
        <div className="avatar-status-wrap">
          <span className="avatar">AS</span>
          <i className="online-pulse-dot" />
        </div>
        <div>
          <strong>Dr. Aarav Sharma</strong>
          <small>Senior Physician</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
