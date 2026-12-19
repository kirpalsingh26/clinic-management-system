import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarPlus, FileText, Pill, Calendar, ArrowRight, User, ShieldCheck, 
  Clock, MapPin, CheckCircle2, RefreshCw 
} from 'lucide-react';

function PatientDashboard() {
  return (
    <div className="page-container fade-up">
      {/* Bold Hero Showcase Banner */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> PATIENT HEALTH PORTAL
          </div>
          <h1 className="admin-hero-title">
            My Health Portal & <em>Vitals Tracking</em>
          </h1>
          <p className="admin-hero-desc">
            Track your appointments, medical reports, prescriptions, and health vitals in one calm, secure workspace.
          </p>

          <div className="admin-hero-actions">
            <Link to="/patient/book" className="primary-button mint-glow-cta">
              <CalendarPlus className="icon-sm inline-icon" /> <span>Book New Appointment</span>
            </Link>
            <Link to="/patient/reports" className="secondary-button light-glass-btn">
              <FileText className="icon-sm inline-icon" /> <span>My Medical Reports</span>
            </Link>
          </div>
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">Next Scheduled Consultation</span>
            <strong className="stat-glass-value text-mint">09:00 AM • 23 Mar</strong>
            <span className="stat-glass-growth">Dr. Aarav Sharma (Cabinet 102)</span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Active Prescriptions & Vitals</span>
            <strong className="stat-glass-value">02 Meds Active</strong>
            <span className="stat-glass-growth text-light">Blood Pressure: 118/76 mmHg (Normal)</span>
          </div>
        </div>
      </section>

      {/* Logged in patient identifier card */}
      <div className="patient-active-badge mb-4">
        <User className="icon-xs inline-icon text-teal" />
        <span>Logged-in Patient: <strong>Ananya Patel (#PT-1001)</strong> • Female, 28 Yrs • Blood Group: O+</span>
      </div>

      {/* Main Grid Content */}
      <div className="dashboard-grid">
        {/* Premium Upcoming Appointment Details Ticket */}
        <article className="dashboard-card upcoming-appointment-ticket">
          <div className="ticket-header-row">
            <div className="ticket-doctor-profile">
              <div className="ticket-doctor-avatar">
                AS
                <span className="online-pulse-dot" />
              </div>
              <div className="ticket-doctor-info">
                <h3>Dr. Aarav Sharma <small className="text-mint font-sans" style={{ fontSize: '12px' }}>★ 4.9</small></h3>
                <p>Senior General Physician • General Medicine</p>
              </div>
            </div>

            <div className="ticket-time-chip">
              <strong>09:00 AM — 23 Mar 2026</strong>
              <small><Clock className="icon-xs inline-icon" /> Starts in 2 Hours</small>
            </div>
          </div>

          <div className="ticket-details-grid">
            <div className="ticket-detail-item">
              <small>Cabinet Room</small>
              <strong className="text-mint"><MapPin className="icon-xs inline-icon" /> Cabinet 102 (Wing A)</strong>
            </div>
            <div className="ticket-detail-item">
              <small>Token Number</small>
              <strong className="font-mono text-mint">#TK-14</strong>
            </div>
            <div className="ticket-detail-item">
              <small>Visit Type</small>
              <strong>Routine Health Check</strong>
            </div>
            <div className="ticket-detail-item">
              <small>Booking Status</small>
              <strong className="text-mint"><CheckCircle2 className="icon-xs inline-icon" /> Confirmed & Paid</strong>
            </div>
          </div>

          <div className="ticket-actions-row">
            <Link to="/patient/appointments" className="primary-button mint-glow-cta" style={{ padding: '8px 16px', fontSize: '13px' }}>
              <Calendar className="icon-xs inline-icon" /> <span>View Calendar</span>
            </Link>
            <button className="secondary-button light-glass-btn" style={{ padding: '8px 16px', fontSize: '13px' }} type="button">
              <MapPin className="icon-xs inline-icon" /> <span>Room Map</span>
            </button>
            <button className="ticket-reschedule-btn" type="button">
              <RefreshCw className="icon-xs inline-icon text-mint" /> <span>Reschedule Visit</span>
            </button>
          </div>
        </article>

        {/* Patient Quick Shortcuts */}
        <aside className="dashboard-card quick-actions-card">
          <p className="eyebrow">PATIENT SERVICES</p>
          <h2>Quick Actions</h2>
          <p className="quick-desc">Manage your healthcare bookings and records:</p>

          <div className="quick-actions-btns">
            <Link to="/patient/book" className="quick-action-btn">
              <span><Calendar className="icon-xs inline-icon text-teal" /> Book Doctor Appointment</span>
              <ArrowRight className="arrow icon-xs" />
            </Link>
            <Link to="/patient/reports" className="quick-action-btn">
              <span><FileText className="icon-xs inline-icon text-teal" /> Download Medical Report</span>
              <ArrowRight className="arrow icon-xs" />
            </Link>
            <Link to="/patient/prescriptions" className="quick-action-btn">
              <span><Pill className="icon-xs inline-icon text-teal" /> View My Prescriptions</span>
              <ArrowRight className="arrow icon-xs" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default PatientDashboard;
