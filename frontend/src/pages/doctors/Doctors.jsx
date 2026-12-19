import React, { useState } from 'react';
import { Plus, X, Stethoscope, Award, Mail, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';

const initialDoctors = [
  { id: 'DOC-01', name: 'Dr. Aarav Sharma', title: 'Senior General Physician', dept: 'General Medicine', exp: '14 Yrs Exp', rating: '4.9 ★', todayPatients: 12, status: 'Available', room: 'Cabinet 102', initials: 'AS' },
  { id: 'DOC-02', name: 'Dr. Priya Nair', title: 'Chief Cardiologist', dept: 'Cardiology', exp: '10 Yrs Exp', rating: '4.8 ★', todayPatients: 8, status: 'In Consultation', room: 'Cabinet 105', initials: 'PN' },
  { id: 'DOC-03', name: 'Dr. Sanjay Gupta', title: 'Orthopedic Surgeon', dept: 'Orthopedics', exp: '16 Yrs Exp', rating: '4.9 ★', todayPatients: 6, status: 'Available', room: 'Cabinet 201', initials: 'SG' },
  { id: 'DOC-04', name: 'Dr. Ananya Roy', title: 'Dermatologist', dept: 'Dermatology', exp: '8 Yrs Exp', rating: '4.7 ★', todayPatients: 9, status: 'Available', room: 'Cabinet 108', initials: 'AR' },
  { id: 'DOC-05', name: 'Dr. Vikram Malhotra', title: 'Neurologist', dept: 'Neurology', exp: '18 Yrs Exp', rating: '5.0 ★', todayPatients: 4, status: 'On Leave', room: 'Cabinet 302', initials: 'VM' },
  { id: 'DOC-06', name: 'Dr. Kavita Joshi', title: 'Pediatrician', dept: 'Pediatrics', exp: '12 Yrs Exp', rating: '4.9 ★', todayPatients: 11, status: 'Available', room: 'Cabinet 110', initials: 'KJ' },
];

function Doctors() {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [deptFilter, setDeptFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDoc, setNewDoc] = useState({
    name: '',
    title: 'Senior Consultant',
    dept: 'General Medicine',
    exp: '5 Yrs Exp',
    email: '',
    license: '',
    room: 'Cabinet 104',
  });

  const handleAddDoctorSubmit = (e) => {
    e.preventDefault();
    if (!newDoc.name) return;

    const initials = newDoc.name
      .replace('Dr. ', '')
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'DC';

    const created = {
      id: `DOC-0${doctors.length + 1}`,
      name: newDoc.name.startsWith('Dr.') ? newDoc.name : `Dr. ${newDoc.name}`,
      title: newDoc.title,
      dept: newDoc.dept,
      exp: newDoc.exp,
      rating: '5.0 ★',
      todayPatients: 0,
      status: 'Available',
      room: newDoc.room,
      initials,
    };

    setDoctors([created, ...doctors]);
    setShowAddModal(false);
    setNewDoc({
      name: '',
      title: 'Senior Consultant',
      dept: 'General Medicine',
      exp: '5 Yrs Exp',
      email: '',
      license: '',
      room: 'Cabinet 104',
    });
  };

  const filteredDoctors = doctors.filter((doc) => {
    return deptFilter === 'All' || doc.dept === deptFilter;
  });

  return (
    <div className="page-container fade-up">
      {/* Bold Hero Showcase Banner */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> CLINIC MEDICAL STAFF
          </div>
          <h1 className="admin-hero-title">
            Practicing Specialists & <em>Doctor Roster</em>
          </h1>
          <p className="admin-hero-desc">
            Overview of practicing physicians, medical staff provisioning, specialty board certifications, and cabinet room assignments.
          </p>

          <div className="admin-hero-actions">
            <button 
              className="primary-button mint-glow-cta" 
              type="button" 
              onClick={() => setShowAddModal(true)}
            >
              <Plus className="icon-sm inline-icon" /> <span>Provision New Doctor</span>
            </button>
          </div>
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">Active Practicing Physicians</span>
            <strong className="stat-glass-value text-mint">{doctors.length} Doctors</strong>
            <span className="stat-glass-growth">6 Specialized Departments</span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Average Patient Rating</span>
            <strong className="stat-glass-value">4.9 / 5.0 ★</strong>
            <span className="stat-glass-growth text-light">NABH Certified Staff</span>
          </div>
        </div>
      </section>

      {/* Specialty Filter Bar */}
      <div className="filter-bar-card">
        <span className="filter-label">Filter by Specialty:</span>
        <div className="filter-tabs">
          {['All', 'General Medicine', 'Cardiology', 'Orthopedics', 'Dermatology', 'Neurology', 'Pediatrics'].map((dept) => (
            <button
              key={dept}
              type="button"
              className={`filter-tab ${deptFilter === dept ? 'active' : ''}`}
              onClick={() => setDeptFilter(dept)}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="doctors-grid">
        {filteredDoctors.map((doc) => (
          <article className="doctor-card" key={doc.id}>
            <div className="doctor-card-top">
              <div className="doctor-avatar-large">
                {doc.initials}
                <span className={`status-indicator ${doc.status === 'Available' ? 'online' : doc.status === 'In Consultation' ? 'busy' : 'away'}`} />
              </div>
              <span className={`status-badge status-${doc.status.toLowerCase().replace(' ', '-')}`}>
                {doc.status}
              </span>
            </div>

            <div className="doctor-info">
              <h3>{doc.name}</h3>
              <p className="doctor-title">{doc.title}</p>
              <span className="doctor-dept-tag">{doc.dept}</span>
            </div>

            <div className="doctor-stats-row">
              <div>
                <small>Experience</small>
                <strong>{doc.exp}</strong>
              </div>
              <div>
                <small>Rating</small>
                <strong className="rating-text">{doc.rating}</strong>
              </div>
              <div>
                <small>Room</small>
                <strong>{doc.room}</strong>
              </div>
            </div>

            <div className="doctor-card-footer">
              <span><b>{doc.todayPatients}</b> appointments today</span>
              <button className="secondary-button-sm" type="button">Profile →</button>
            </div>
          </article>
        ))}
      </div>

      {/* Add Doctor Admin Provisioning Modal */}
      {showAddModal && (
        <div className="modal-backdrop" onClick={() => setShowAddModal(false)}>
          <div className="modal-content fade-up" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="eyebrow">ADMIN PROVISIONING</p>
                <h2>Register New Doctor</h2>
              </div>
              <button 
                type="button" 
                className="close-btn" 
                onClick={() => setShowAddModal(false)}
              >
                <X className="icon-sm" />
              </button>
            </div>

            <form onSubmit={handleAddDoctorSubmit} className="modal-form">
              <label>
                Full Doctor Name
                <div className="input-with-icon">
                  <Stethoscope className="input-icon" />
                  <input
                    type="text"
                    placeholder="e.g. Dr. Rohan Kapoor"
                    value={newDoc.name}
                    onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
                    required
                  />
                </div>
              </label>

              <div className="two-fields">
                <label>
                  Department / Specialty
                  <select
                    className="input-select"
                    value={newDoc.dept}
                    onChange={(e) => setNewDoc({ ...newDoc, dept: e.target.value })}
                  >
                    <option value="General Medicine">General Medicine</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Pediatrics">Pediatrics</option>
                  </select>
                </label>

                <label>
                  Doctor Title / Designation
                  <input
                    type="text"
                    placeholder="e.g. Chief Consultant"
                    value={newDoc.title}
                    onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                    required
                  />
                </label>
              </div>

              <div className="two-fields">
                <label>
                  Doctor Email Address
                  <div className="input-with-icon">
                    <Mail className="input-icon" />
                    <input
                      type="email"
                      placeholder="dr.rohan@clinic.com"
                      value={newDoc.email}
                      onChange={(e) => setNewDoc({ ...newDoc, email: e.target.value })}
                      required
                    />
                  </div>
                </label>

                <label>
                  Medical License Reg #
                  <div className="input-with-icon">
                    <Award className="input-icon" />
                    <input
                      type="text"
                      placeholder="MED-REG-2026-908"
                      value={newDoc.license}
                      onChange={(e) => setNewDoc({ ...newDoc, license: e.target.value })}
                      required
                    />
                  </div>
                </label>
              </div>

              <div className="two-fields">
                <label>
                  Years of Experience
                  <input
                    type="text"
                    placeholder="8 Yrs Exp"
                    value={newDoc.exp}
                    onChange={(e) => setNewDoc({ ...newDoc, exp: e.target.value })}
                    required
                  />
                </label>

                <label>
                  Cabinet Room Assignment
                  <div className="input-with-icon">
                    <Building2 className="input-icon" />
                    <input
                      type="text"
                      placeholder="Cabinet 106"
                      value={newDoc.room}
                      onChange={(e) => setNewDoc({ ...newDoc, room: e.target.value })}
                      required
                    />
                  </div>
                </label>
              </div>

              <div className="modal-actions">
                <button 
                  type="button" 
                  className="secondary-button" 
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  <CheckCircle2 className="icon-sm inline-icon" /> Provision Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Doctors;