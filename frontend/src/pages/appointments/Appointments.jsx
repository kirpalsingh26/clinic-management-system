import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, User, ShieldCheck, Clock, MapPin, CheckCircle2,
  RefreshCw, FileText
} from 'lucide-react';
import TableEmptyState from '../../components/shared/TableEmptyState';

const mockAppointments = [
  { id: 'APT-901', time: '09:00 AM', date: '23 Mar 2026', patient: 'Ananya Patel', doctor: 'Dr. Aarav Sharma', doctorInitials: 'AS', department: 'General Medicine', type: 'Routine Checkup', room: 'Cabinet 102', status: 'Confirmed' },
  { id: 'APT-902', time: '09:45 AM', date: '25 Mar 2026', patient: 'Rajesh Kumar', doctor: 'Dr. Priya Nair', doctorInitials: 'PN', department: 'Cardiology', type: 'ECG Review', room: 'Cabinet 105', status: 'Confirmed' },
  { id: 'APT-903', time: '10:30 AM', date: '12 Apr 2026', patient: 'Ananya Patel', doctor: 'Dr. Priya Nair', doctorInitials: 'PN', department: 'Cardiology', type: 'Heart Follow-up', room: 'Cabinet 105', status: 'Scheduled' },
  { id: 'APT-904', time: '11:15 AM', date: '20 Mar 2026', patient: 'Meera Iyer', doctor: 'Dr. Sanjay Gupta', doctorInitials: 'SG', department: 'Orthopedics', type: 'Joint Evaluation', room: 'Cabinet 201', status: 'Completed' },
  { id: 'APT-905', time: '12:00 PM', date: '26 Mar 2026', patient: 'Kabir Singh', doctor: 'Dr. Priya Nair', doctorInitials: 'PN', department: 'Cardiology', type: 'Lab Assessment', room: 'Cabinet 105', status: 'Confirmed' },
  { id: 'APT-906', time: '02:30 PM', date: '18 May 2026', patient: 'Ananya Patel', doctor: 'Dr. Sanjay Gupta', doctorInitials: 'SG', department: 'Orthopedics', type: 'Post-op Spine Review', room: 'Cabinet 201', status: 'Scheduled' },
];

function Appointments({ isPatientPortal = false, patientName = 'Ananya Patel' }) {
  const [filter, setFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('Today');

  const baseAppointments = isPatientPortal
    ? mockAppointments.filter((apt) => apt.patient.toLowerCase() === patientName.toLowerCase())
    : mockAppointments;

  const filtered = baseAppointments.filter((apt) => {
    return filter === 'All' || apt.status === filter;
  });

  return (
    <div className="page-container fade-up">
      {/* Bold Hero Showcase Banner */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> {isPatientPortal ? 'MY APPOINTMENTS' : 'CLINIC SCHEDULING DESK'}
          </div>
          <h1 className="admin-hero-title">
            {isPatientPortal ? (
              <>MY <em>APPOINTMENTS</em></>
            ) : (
              <>Appointments Calendar & <em>Visit Scheduling</em></>
            )}
          </h1>
          <p className="admin-hero-desc">
            {isPatientPortal
              ? 'View your upcoming doctor consultations, cabinet room locations, and past visit history.'
              : 'Manage patient bookings, doctor schedules, consultation cabinets, and visit slots.'}
          </p>

          <div className="admin-hero-actions">
            <Link to={isPatientPortal ? "/patient/book" : "/appointments"} className="primary-button mint-glow-cta">
              <Plus className="icon-sm inline-icon" /> <span>Book New Appointment</span>
            </Link>
          </div>
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">{isPatientPortal ? 'Total My Appointments' : 'Bookings Today'}</span>
            <strong className="stat-glass-value text-mint">{baseAppointments.length} Appointments</strong>
            <span className="stat-glass-growth">Live Cabinet Sync</span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Confirmed & Scheduled</span>
            <strong className="stat-glass-value">
              {baseAppointments.filter(a => a.status === 'Confirmed' || a.status === 'Scheduled').length} Active
            </strong>
            <span className="stat-glass-growth text-light">Minimal Waiting Desk</span>
          </div>
        </div>
      </section>

      {/* Table & Controls Card */}
      <div className="table-controls-card">
        <div className="search-filter-group">
          {isPatientPortal ? (
            <div className="patient-active-badge">
              <User className="icon-xs inline-icon text-teal" />
              <span>Logged-in Patient: <strong>{patientName} (#PT-1001)</strong></span>
            </div>
          ) : (
            <div className="date-toggle-group">
              {['Today', 'Tomorrow', 'This Week'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`date-toggle-btn ${dateFilter === d ? 'active' : ''}`}
                  onClick={() => setDateFilter(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          )}

          <div className="filter-tabs">
            {['All', 'Confirmed', 'Scheduled', 'Completed'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`filter-tab ${filter === tab ? 'active' : ''}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Appointments Table */}
        {filtered.length === 0 ? (
          <TableEmptyState
            title="No appointments found"
            description="Try selecting a different status filter or date range."
          />
        ) : (
          <>
            <div className="table-responsive">
              <table className="care-table patient-appointments-table">
                <thead>
                  <tr>
                    <th>Time & Date</th>
                    {!isPatientPortal && <th>Patient Name</th>}
                    <th>Assigned Physician</th>
                    <th>Department</th>
                    <th>Visit Reason</th>
                    <th>Cabinet Room</th>
                    <th>Booking Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((apt, i) => (
                    <tr key={apt.id}>
                      <td>
                        <div className="time-cell-pretty">
                          <span className="pretty-time-badge">
                            <Clock className="icon-xs inline-icon text-teal" /> {apt.time}
                          </span>
                          <small className="pretty-date-text">{apt.date}</small>
                        </div>
                      </td>
                      {!isPatientPortal && (
                        <td>
                          <div className="patient-cell">
                            <span className={`patient-avatar avatar-${i % 4}`}>
                              {apt.patient.split(' ').map(n => n[0]).join('')}
                            </span>
                            <strong>{apt.patient}</strong>
                          </div>
                        </td>
                      )}
                      <td>
                        <div className="doctor-cell-pretty">
                          <span className="doc-avatar-chip">{apt.doctorInitials}</span>
                          <div>
                            <strong className="doc-name">{apt.doctor}</strong>
                            <small className="doc-dept-sub">{apt.department}</small>
                          </div>
                        </div>
                      </td>
                      <td><span className="dept-pill">{apt.department}</span></td>
                      <td><strong>{apt.type}</strong></td>
                      <td>
                        <span className="room-tag-pretty">
                          <MapPin className="icon-xs inline-icon text-teal" /> {apt.room}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge status-${apt.status.toLowerCase().replace(' ', '-')}`}>
                          {apt.status === 'Confirmed' && <CheckCircle2 className="icon-xs inline-icon" />}
                          {apt.status}
                        </span>
                      </td>
                      <td className="text-right">
                        <div className="actions-cell-inline">
                          {isPatientPortal ? (
                            <>
                              <button type="button" className="btn-action-ghost" title="Reschedule Visit">
                                <RefreshCw className="icon-xs inline-icon" /> Reschedule
                              </button>
                              <button type="button" className="btn-action-primary" title="View Ticket">
                                <FileText className="icon-xs inline-icon" /> Ticket
                              </button>
                            </>
                          ) : (
                            <button type="button" className="btn-action-primary" title="View Details">
                              Details
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-meta-bar">
              <span>Showing {filtered.length} of {baseAppointments.length} appointments</span>
              {filter !== 'All' && <span>Filtered by: {filter}</span>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Appointments;