import React from 'react';
import { Pill, Printer, User, ShieldCheck, Plus } from 'lucide-react';

const mockPrescriptions = [
  { id: 'RX-8801', date: '23 Mar 2026', patient: 'Ananya Patel', doctor: 'Dr. Aarav Sharma', meds: ['Paracetamol 500mg (1-0-1)', 'Multivitamin Complex (1-0-0)'], duration: '30 Days', status: 'Active' },
  { id: 'RX-8802', date: '23 Mar 2026', patient: 'Rohan Mehta', doctor: 'Dr. Aarav Sharma', meds: ['Amlodipine 5mg (0-0-1)', 'Telmisartan 40mg (1-0-0)'], duration: '30 Days', status: 'Active' },
  { id: 'RX-8803', date: '22 Mar 2026', patient: 'Meera Iyer', doctor: 'Dr. Sanjay Gupta', meds: ['Ibuprofen 400mg (1-0-1)', 'Calcium & Vit D3 (0-1-0)'], duration: '14 Days', status: 'Active' },
  { id: 'RX-8804', date: '10 Feb 2026', patient: 'Ananya Patel', doctor: 'Dr. Priya Nair', meds: ['Vitamin D3 60,000 IU (Weekly)', 'Omega-3 Fish Oil (0-1-0)'], duration: '60 Days', status: 'Completed' },
];

function Prescription({ isPatientPortal = false, patientName = 'Ananya Patel' }) {
  const basePrescriptions = isPatientPortal
    ? mockPrescriptions.filter((rx) => rx.patient.toLowerCase() === patientName.toLowerCase())
    : mockPrescriptions;

  return (
    <div className="page-container fade-up">
      {/* Bold Hero Showcase Banner */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> {isPatientPortal ? 'MY PRESCRIPTIONS' : 'MEDICATION & E-RX WORKSPACE'}
          </div>
          <h1 className="admin-hero-title">
            {isPatientPortal ? (
              <>My Digital <em>Prescriptions & Meds</em></>
            ) : (
              <>Digital Prescriptions & <em>E-Medication Desk</em></>
            )}
          </h1>
          <p className="admin-hero-desc">
            {isPatientPortal
              ? 'View your active medications, dosage schedules, refill reminders, and verified digital doctor signatures.'
              : 'Create, issue, and manage electronic medical prescriptions with verified physician digital signatures.'}
          </p>

          {!isPatientPortal && (
            <div className="admin-hero-actions">
              <button className="primary-button mint-glow-cta" type="button">
                <Plus className="icon-sm inline-icon" /> <span>Issue New Prescription</span>
              </button>
            </div>
          )}
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">{isPatientPortal ? 'Active Prescriptions' : 'Total Issued This Month'}</span>
            <strong className="stat-glass-value text-mint">{basePrescriptions.length} Records</strong>
            <span className="stat-glass-growth">100% Digital Signature Seal</span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Verified Doctor Seals</span>
            <strong className="stat-glass-value">{basePrescriptions.length} Verified</strong>
            <span className="stat-glass-growth text-light">Valid Across All Pharmacies</span>
          </div>
        </div>
      </section>

      {/* Prescription Cards Table */}
      <div className="table-controls-card">
        <div className="card-heading">
          {isPatientPortal ? (
            <div className="patient-active-badge">
              <User className="icon-xs inline-icon text-teal" />
              <span>Logged-in Patient: <strong>{patientName} (#PT-1001)</strong></span>
            </div>
          ) : (
            <div>
              <h2>Recent Prescriptions</h2>
              <p className="card-sub">Latest medication charts issued by clinic doctors</p>
            </div>
          )}
        </div>

        <div className="table-responsive">
          <table className="care-table">
            <thead>
              <tr>
                <th>Rx ID</th>
                <th>Issue Date</th>
                {!isPatientPortal && <th>Patient Name</th>}
                <th>Prescribing Doctor</th>
                <th>Prescribed Medications & Dosage</th>
                <th>Duration</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {basePrescriptions.map((rx, i) => (
                <tr key={rx.id}>
                  <td className="font-mono text-muted">{rx.id}</td>
                  <td>{rx.date}</td>
                  {!isPatientPortal && (
                    <td>
                      <div className="patient-cell">
                        <span className={`patient-avatar avatar-${i % 4}`}>
                          {rx.patient.split(' ').map(n => n[0]).join('')}
                        </span>
                        <strong>{rx.patient}</strong>
                      </div>
                    </td>
                  )}
                  <td><strong>{rx.doctor}</strong></td>
                  <td>
                    <ul className="meds-list">
                      {rx.meds.map((m, idx) => (
                        <li key={idx}><Pill className="icon-xs inline-icon text-teal" /> {m}</li>
                      ))}
                    </ul>
                  </td>
                  <td>{rx.duration}</td>
                  <td>
                    <span className={`status-badge status-${rx.status.toLowerCase()}`}>
                      {rx.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <button type="button" className="btn-action-ghost" onClick={() => window.print()} title="Print Prescription">
                      <Printer className="icon-xs inline-icon" /> Print
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Prescription;