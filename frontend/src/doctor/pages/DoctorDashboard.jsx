import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, FileText, Clock, ArrowRight, Stethoscope, ShieldCheck } from 'lucide-react';

function DoctorDashboard() {
  const upcomingPatients = [
    { time: '09:00 AM', name: 'Ananya Patel', age: '28 / F', reason: 'General Checkup', status: 'In Consultation', room: 'Cabinet 102' },
    { time: '10:30 AM', name: 'Rohan Mehta', age: '42 / M', reason: 'Hypertension Review', status: 'Next Up', room: 'Cabinet 102' },
    { time: '11:15 AM', name: 'Meera Iyer', age: '35 / F', reason: 'Post-op Follow-up', status: 'Waiting', room: 'Cabinet 102' },
    { time: '12:00 PM', name: 'Kabir Singh', age: '50 / M', reason: 'Lab Results Assessment', status: 'Scheduled', room: 'Cabinet 102' },
  ];

  return (
    <div className="page-container fade-up">
      {/* Bold Hero Showcase Banner */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> DOCTOR CONSULTATION DESK
          </div>
          <h1 className="admin-hero-title">
            Doctor Clinical Desk & <em>Cabinet 102 Queue</em>
          </h1>
          <p className="admin-hero-desc">
            Dr. Aarav Sharma • General Medicine Department • Manage active patient call queue, write e-prescriptions, and sign medical reports.
          </p>

          <div className="admin-hero-actions">
            <Link to="/doctor/prescriptions" className="primary-button mint-glow-cta">
              <Pill className="icon-sm inline-icon" /> <span>Write Prescription</span>
            </Link>
            <Link to="/doctor/reports" className="secondary-button light-glass-btn">
              <FileText className="icon-sm inline-icon" /> <span>Generate Medical Report</span>
            </Link>
          </div>
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">Today's Appointments</span>
            <strong className="stat-glass-value text-mint">12 Patients</strong>
            <span className="stat-glass-growth">04 Currently In Waiting Room</span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Completed Consultations</span>
            <strong className="stat-glass-value">05 Completed</strong>
            <span className="stat-glass-growth text-light">03 Medical Reports Signed</span>
          </div>
        </div>
      </section>

      {/* Logged in doctor identifier card */}
      <div className="patient-active-badge mb-4">
        <Stethoscope className="icon-xs inline-icon text-teal" />
        <span>Logged-in Physician: <strong>Dr. Aarav Sharma (M.D., Internal Medicine)</strong> • Cabinet 102</span>
      </div>

      {/* Current Patient & Queue Desk */}
      <div className="dashboard-grid">
        <article className="dashboard-card">
          <div className="card-heading">
            <div>
              <h2>Active Patient Queue (Cabinet 102)</h2>
              <p className="card-sub">Patients waiting for Dr. Aarav Sharma today</p>
            </div>
            <Link to="/doctor/queue" className="link-action">Call Next Patient →</Link>
          </div>

          <div className="table-responsive">
            <table className="care-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Patient Name</th>
                  <th>Age / Gender</th>
                  <th>Reason for Visit</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {upcomingPatients.map((p, i) => (
                  <tr key={i}>
                    <td><strong className="text-teal">{p.time}</strong></td>
                    <td>
                      <div className="patient-cell">
                        <span className={`patient-avatar avatar-${i % 4}`}>
                          {p.name.split(' ').map(n => n[0]).join('')}
                        </span>
                        <strong>{p.name}</strong>
                      </div>
                    </td>
                    <td>{p.age}</td>
                    <td>{p.reason}</td>
                    <td>
                      <span className={`status-badge status-${p.status.toLowerCase().replace(' ', '-')}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="text-right">
                      <Link to="/doctor/prescriptions" className="btn-action-primary">Prescribe</Link>
                      <Link to="/doctor/reports" className="btn-action-ghost">Report</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Doctor Quick Tools */}
        <aside className="dashboard-card quick-actions-card">
          <p className="eyebrow">CLINICAL SHORTCUTS</p>
          <h2>Doctor Tools</h2>
          <p className="quick-desc">Quick clinical operations for active patient:</p>

          <div className="quick-actions-btns">
            <Link to="/doctor/queue" className="quick-action-btn">
              <span><Clock className="icon-xs inline-icon text-teal" /> Open Live Call Queue</span>
              <ArrowRight className="arrow icon-xs" />
            </Link>
            <Link to="/doctor/prescriptions" className="quick-action-btn">
              <span><Pill className="icon-xs inline-icon text-teal" /> Issue Prescription</span>
              <ArrowRight className="arrow icon-xs" />
            </Link>
            <Link to="/doctor/reports" className="quick-action-btn">
              <span><FileText className="icon-xs inline-icon text-teal" /> Generate Medical Report</span>
              <ArrowRight className="arrow icon-xs" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default DoctorDashboard;
