import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Stethoscope, UserCheck, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="heart-svg">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
  </svg>
);

function PortalSelect() {
  return (
    <div className="portal-select-page fade-up">
      <header className="portal-select-header">
        <div className="brand lg-brand">
          <span className="brand-mark"><HeartIcon /></span>
          <span>Care<span>Sync</span></span>
        </div>
        <p className="eyebrow">INTEGRATED CLINIC MANAGEMENT SYSTEM</p>
        <h1>Select Workspace Portal</h1>
        <p className="portal-subtitle">Choose a role-based workspace to enter CareSync healthcare systems:</p>
      </header>

      <div className="portal-cards-grid">
        {/* 1. Admin Portal */}
        <Link to="/admin/dashboard" className="portal-select-card admin-card">
          <div className="portal-card-top">
            <span className="portal-badge admin-badge-tag">ADMIN SYSTEM</span>
            <Building2 className="portal-icon text-amber" />
          </div>
          <h2>Clinic Admin Portal</h2>
          <p>Master control panel for clinic staff roster, patient directory, global queue monitor, billing, and system configuration.</p>
          <ul className="portal-features">
            <li><CheckCircle2 className="icon-xs text-mint" /> Staff & Doctor Management</li>
            <li><CheckCircle2 className="icon-xs text-mint" /> Financial Billing & Invoices</li>
            <li><CheckCircle2 className="icon-xs text-mint" /> Live Waiting Room Queue</li>
          </ul>
          <span className="portal-enter-btn admin-enter">
            <span>Enter Admin Portal</span>
            <ArrowRight className="icon-sm" />
          </span>
        </Link>

        {/* 2. Doctor Portal */}
        <Link to="/doctor/dashboard" className="portal-select-card doctor-card">
          <div className="portal-card-top">
            <span className="portal-badge doctor-badge-tag">DOCTOR SYSTEM</span>
            <Stethoscope className="portal-icon text-sky" />
          </div>
          <h2>Doctor Consultation Desk</h2>
          <p>Physician consultation workspace for daily appointments, calling next patient, digital prescriptions, and patient medical reports.</p>
          <ul className="portal-features">
            <li><CheckCircle2 className="icon-xs text-mint" /> Consultation Queue Calling</li>
            <li><CheckCircle2 className="icon-xs text-mint" /> Digital Prescription Writer</li>
            <li><CheckCircle2 className="icon-xs text-mint" /> Patient Medical Report Sign-off</li>
          </ul>
          <span className="portal-enter-btn doctor-enter">
            <span>Enter Doctor Desk</span>
            <ArrowRight className="icon-sm" />
          </span>
        </Link>

        {/* 3. Patient Portal */}
        <Link to="/patient/dashboard" className="portal-select-card patient-card">
          <div className="portal-card-top">
            <span className="portal-badge patient-badge-tag">PATIENT SYSTEM</span>
            <UserCheck className="portal-icon text-green" />
          </div>
          <h2>Patient Health Portal</h2>
          <p>Self-service portal for patients to book appointments, inspect medical reports, view prescriptions, and download invoices.</p>
          <ul className="portal-features">
            <li><CheckCircle2 className="icon-xs text-mint" /> Doctor Appointment Booking</li>
            <li><CheckCircle2 className="icon-xs text-mint" /> Download Medical Reports</li>
            <li><CheckCircle2 className="icon-xs text-mint" /> Prescriptions & Receipts</li>
          </ul>
          <span className="portal-enter-btn patient-enter">
            <span>Enter Patient Portal</span>
            <ArrowRight className="icon-sm" />
          </span>
        </Link>
      </div>

      <footer className="portal-select-footer">
        <p><ShieldCheck className="icon-xs inline-icon" /> CareSync Health System • 256-Bit Encrypted Healthcare Architecture</p>
      </footer>
    </div>
  );
}

export default PortalSelect;
