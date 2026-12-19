import React from 'react';
import { X } from 'lucide-react';
import { Brand, NavItems } from './Sidebar';

function MobileSidebar({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="mobile-sidebar-wrapper">
      <div 
        className="mobile-sidebar-backdrop" 
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="mobile-sidebar-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <div className="mobile-sidebar-header">
          <Brand />
          <button 
            type="button" 
            className="mobile-sidebar-close" 
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X className="icon-sm" />
          </button>
        </div>
        
        <div className="mobile-sidebar-body">
          <NavItems onNavigate={onClose} />
        </div>

        <div className="mobile-sidebar-footer">
          <div className="sidebar-user">
            <span className="avatar">AS</span>
            <div>
              <strong>Dr. Aarav Sharma</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default MobileSidebar;
