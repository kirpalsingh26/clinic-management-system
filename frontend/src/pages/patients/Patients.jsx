import React, { useState } from 'react';
import { UserPlus, Search, X, CheckCircle2, User, Phone, Mail, HeartPulse, ShieldCheck } from 'lucide-react';
import TableEmptyState from '../../components/shared/TableEmptyState';

const initialPatients = [
  { id: 'PT-1001', name: 'Ananya Patel', age: 28, gender: 'Female', blood: 'O+', phone: '+91 98765 43210', email: 'ananya.patel@example.com', lastVisit: '23 Mar 2026', status: 'Active', condition: 'General Routine' },
  { id: 'PT-1002', name: 'Rohan Mehta', age: 42, gender: 'Male', blood: 'A+', phone: '+91 98123 45678', email: 'rohan.mehta@example.com', lastVisit: '20 Mar 2026', status: 'In Treatment', condition: 'Hypertension' },
  { id: 'PT-1003', name: 'Meera Iyer', age: 35, gender: 'Female', blood: 'B+', phone: '+91 97654 32109', email: 'meera.iyer@example.com', lastVisit: '18 Mar 2026', status: 'Active', condition: 'Post-op Review' },
  { id: 'PT-1004', name: 'Kabir Singh', age: 50, gender: 'Male', blood: 'AB+', phone: '+91 99887 76655', email: 'kabir.singh@example.com', lastVisit: '15 Mar 2026', status: 'Completed', condition: 'Diabetes Mgmt' },
  { id: 'PT-1005', name: 'Sunita Sharma', age: 61, gender: 'Female', blood: 'O-', phone: '+91 91234 56789', email: 'sunita.sharma@example.com', lastVisit: '12 Mar 2026', status: 'Follow Up', condition: 'Cardiology Check' },
  { id: 'PT-1006', name: 'Aarush Verma', age: 19, gender: 'Male', blood: 'B-', phone: '+91 94567 89012', email: 'aarush.verma@example.com', lastVisit: '10 Mar 2026', status: 'Active', condition: 'Dermatology' },
];

function Patients() {
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '30',
    gender: 'Female',
    blood: 'O+',
    phone: '',
    email: '',
    condition: 'General Checkup',
  });

  const handleAddPatientSubmit = (e) => {
    e.preventDefault();
    if (!newPatient.name) return;

    const created = {
      id: `PT-100${patients.length + 1}`,
      name: newPatient.name,
      age: Number(newPatient.age) || 25,
      gender: newPatient.gender,
      blood: newPatient.blood,
      phone: newPatient.phone || '+91 98000 00000',
      email: newPatient.email || 'patient@example.com',
      lastVisit: 'Today',
      status: 'Active',
      condition: newPatient.condition,
    };

    setPatients([created, ...patients]);
    setShowAddModal(false);
    setNewPatient({
      name: '',
      age: '30',
      gender: 'Female',
      blood: 'O+',
      phone: '',
      email: '',
      condition: 'General Checkup',
    });
  };

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch = patient.name.toLowerCase().includes(search.toLowerCase()) || 
                          patient.id.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || patient.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page-container fade-up">
      {/* Bold Hero Showcase Banner */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> PATIENT DIRECTORY & RECORDS
          </div>
          <h1 className="admin-hero-title">
            Master Patient Directory & <em>Health Records</em>
          </h1>
          <p className="admin-hero-desc">
            Comprehensive health history, vital assessments, treatment plans, and medical record management for all registered patients.
          </p>

          <div className="admin-hero-actions">
            <button 
              className="primary-button mint-glow-cta" 
              type="button"
              onClick={() => setShowAddModal(true)}
            >
              <UserPlus className="icon-sm inline-icon" /> <span>Register New Patient</span>
            </button>
          </div>
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">Total Registered Patients</span>
            <strong className="stat-glass-value text-mint">1,420 Active</strong>
            <span className="stat-glass-growth">99.8% Medical Record Accuracy</span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Active Clinical Treatments</span>
            <strong className="stat-glass-value">184 Cases</strong>
            <span className="stat-glass-growth text-light">42 New Patients This Month</span>
          </div>
        </div>
      </section>

      {/* Controls: Search & Tabs */}
      <div className="table-controls-card">
        <div className="search-filter-group">
          <div className="table-search">
            <Search className="search-icon icon-xs" />
            <input 
              type="text" 
              placeholder="Search patient by name or ID..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-tabs">
            {['All', 'Active', 'In Treatment', 'Follow Up', 'Completed'].map((tab) => (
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

        {/* Data Table */}
        {filteredPatients.length === 0 ? (
          <TableEmptyState
            title="No patients match your search"
            description="Clear your search or try a different status filter to see more records."
          />
        ) : (
          <>
            <div className="table-responsive">
              <table className="care-table">
                <thead>
                  <tr>
                    <th>Patient ID</th>
                    <th>Patient Name</th>
                    <th>Age / Gender</th>
                    <th>Blood Group</th>
                    <th>Phone Number</th>
                    <th>Last Visit</th>
                    <th>Primary Condition</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPatients.map((p, i) => (
                    <tr key={p.id}>
                      <td className="font-mono text-muted">{p.id}</td>
                      <td>
                        <div className="patient-cell">
                          <span className={`patient-avatar avatar-${i % 4}`}>
                            {p.name.split(' ').map(n => n[0]).join('')}
                          </span>
                          <div>
                            <strong>{p.name}</strong>
                            <small className="block-date text-muted">{p.email}</small>
                          </div>
                        </div>
                      </td>
                      <td>{p.age} yrs • {p.gender}</td>
                      <td><span className="blood-tag">{p.blood}</span></td>
                      <td>{p.phone}</td>
                      <td>{p.lastVisit}</td>
                      <td>{p.condition}</td>
                      <td>
                        <span className={`status-badge status-${p.status.toLowerCase().replace(' ', '-')}`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="text-right">
                        <button type="button" className="btn-action-ghost" title="View Profile">Profile</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-meta-bar">
              <span>Showing {filteredPatients.length} of {patients.length} patients</span>
              {filter !== 'All' && <span>Filtered by: {filter}</span>}
            </div>
          </>
        )}
      </div>

      {/* Register New Patient Modal */}
      {showAddModal && (
        <div className="modal-backdrop" onClick={() => setShowAddModal(false)}>
          <div className="modal-content fade-up" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="eyebrow">PATIENT REGISTRATION</p>
                <h2>Register New Patient</h2>
              </div>
              <button 
                type="button" 
                className="close-btn" 
                onClick={() => setShowAddModal(false)}
              >
                <X className="icon-sm" />
              </button>
            </div>

            <form onSubmit={handleAddPatientSubmit} className="modal-form">
              <label>
                Full Patient Name
                <div className="input-with-icon">
                  <User className="input-icon" />
                  <input
                    type="text"
                    placeholder="e.g. Vikram Malhotra"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                    required
                  />
                </div>
              </label>

              <div className="two-fields">
                <label>
                  Age
                  <input
                    type="number"
                    placeholder="30"
                    value={newPatient.age}
                    onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
                    required
                  />
                </label>

                <label>
                  Gender
                  <select
                    className="input-select"
                    value={newPatient.gender}
                    onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value })}
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
              </div>

              <div className="two-fields">
                <label>
                  Blood Group
                  <select
                    className="input-select"
                    value={newPatient.blood}
                    onChange={(e) => setNewPatient({ ...newPatient, blood: e.target.value })}
                  >
                    <option value="O+">O+</option>
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="AB+">AB+</option>
                    <option value="O-">O-</option>
                    <option value="A-">A-</option>
                    <option value="B-">B-</option>
                    <option value="AB-">AB-</option>
                  </select>
                </label>

                <label>
                  Phone Number
                  <div className="input-with-icon">
                    <Phone className="input-icon" />
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      value={newPatient.phone}
                      onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
                      required
                    />
                  </div>
                </label>
              </div>

              <div className="two-fields">
                <label>
                  Email Address
                  <div className="input-with-icon">
                    <Mail className="input-icon" />
                    <input
                      type="email"
                      placeholder="patient@example.com"
                      value={newPatient.email}
                      onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
                      required
                    />
                  </div>
                </label>

                <label>
                  Primary Medical Concern
                  <div className="input-with-icon">
                    <HeartPulse className="input-icon" />
                    <input
                      type="text"
                      placeholder="General Checkup / Routine"
                      value={newPatient.condition}
                      onChange={(e) => setNewPatient({ ...newPatient, condition: e.target.value })}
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
                  <CheckCircle2 className="icon-sm inline-icon" /> Register Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Patients;