import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  Search, Bell, Menu, Sparkles, LayoutDashboard, Users, Calendar, 
  Stethoscope, Clock, Pill, Receipt, FileText, Settings 
} from 'lucide-react';
import { HeartIcon } from './Sidebar';

const mainNavItems = [
  { label: 'Dashboard', path: '/dashboard', Icon: LayoutDashboard },
  { label: 'Patients', path: '/patients', Icon: Users },
  { label: 'Appointments', path: '/appointments', Icon: Calendar },
  { label: 'Doctors', path: '/doctors', Icon: Stethoscope },
  { label: 'Queue', path: '/queue', Icon: Clock },
  { label: 'Prescriptions', path: '/prescriptions', Icon: Pill },
];

const secondaryNavItems = [
  { label: 'Billing', path: '/billing', Icon: Receipt },
  { label: 'Reports', path: '/reports', Icon: FileText },
  { label: 'Settings', path: '/settings', Icon: Settings },
];

function Header({ onMenuClick }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="app-header">
      {/* Mobile / Tablet Left Controls */}
      <div className="header-left">
        <button 
          className="menu-button" 
          onClick={onMenuClick} 
          aria-label="Open navigation"
          type="button"
        >
          <Menu className="icon-sm" />
        </button>

        <Link className="header-brand-mobile" to="/dashboard">
          <span className="brand-mark-mini">
            <HeartIcon />
          </span>
          <span>Care<span>Sync</span></span>
        </Link>

        {/* Date & Greeting on Desktop */}
        <div className="header-greeting">
          <span className="greeting-date">Monday, 23 March</span>
          <strong className="greeting-text">
            Good morning, Dr. Aarav <Sparkles className="sparkle-icon" />
          </strong>
        </div>
      </div>

      {/* Responsive Navigation Bar */}
      <nav className="header-nav" aria-label="Header navigation">
        <div className="header-nav-scroll">
          {mainNavItems.map(({ label, path, Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => 
                isActive ? 'header-nav-item active' : 'header-nav-item'
              }
            >
              <Icon className="nav-item-icon" />
              <span className="nav-item-label">{label}</span>
            </NavLink>
          ))}
          <span className="nav-divider" />
          {secondaryNavItems.map(({ label, path, Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => 
                isActive ? 'header-nav-item active' : 'header-nav-item'
              }
            >
              <Icon className="nav-item-icon" />
              <span className="nav-item-label">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Header Right Actions */}
      <div className="header-actions">
        {/* Quick Search */}
        <div className={`header-search ${showSearch ? 'search-expanded' : ''}`}>
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search patients, doctors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSearch(true)}
            onBlur={() => setShowSearch(false)}
            aria-label="Search dashboard"
          />
        </div>

        {/* Notifications */}
        <button 
          type="button" 
          className="header-icon notification-btn" 
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell className="icon-sm" />
          <span className="notification-badge">3</span>
        </button>

        {/* User Profile */}
        <div className="header-user-profile" title="Dr. Aarav Sharma">
          <div className="header-avatar">
            AS
            <span className="status-indicator" />
          </div>
          <div className="header-user-info">
            <span className="user-name">Dr. Aarav</span>
            <span className="user-role">Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
