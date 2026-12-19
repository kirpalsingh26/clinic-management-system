import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, Users, Stethoscope, IndianRupee, Clock, 
  CreditCard, ArrowUpRight, UserPlus, Building2, Receipt, FileText 
} from 'lucide-react';

const deptRevenue = [
  { name: 'Cardiology', amount: '₹1,85,000', percent: 38, color: '#137c70' },
  { name: 'General Medicine', amount: '₹1,20,000', percent: 25, color: '#7ae8ca' },
  { name: 'Orthopedics', amount: '₹95,000', percent: 20, color: '#0e5a58' },
  { name: 'Radiology & Labs', amount: '₹85,000', percent: 17, color: '#f59e0b' },
];

const paymentMethods = [
  { method: 'UPI Instant Pay', percent: 45, count: '184 Transactions', amount: '₹2,18,250' },
  { method: 'Credit / Debit Card', percent: 30, count: '120 Transactions', amount: '₹1,45,500' },
  { method: 'Cash Payment', percent: 15, count: '60 Transactions', amount: '₹72,750' },
  { method: 'Insurance Claim', percent: 10, count: '40 Transactions', amount: '₹48,500' },
];

const recentPatientsMaster = [
  { id: 'PT-1001', name: 'Ananya Patel', age: '28 / F', doctor: 'Dr. Aarav Sharma', visit: '23 Mar 2026', totalSpent: '₹3,600', status: 'Active' },
  { id: 'PT-1002', name: 'Rohan Mehta', age: '42 / M', doctor: 'Dr. Priya Nair', visit: '20 Mar 2026', totalSpent: '₹2,200', status: 'Active' },
  { id: 'PT-1003', name: 'Meera Iyer', age: '35 / F', doctor: 'Dr. Sanjay Gupta', visit: '18 Mar 2026', totalSpent: '₹1,000', status: 'Pending Followup' },
  { id: 'PT-1004', name: 'Kabir Singh', age: '50 / M', doctor: 'Dr. Priya Nair', visit: '15 Mar 2026', totalSpent: '₹5,400', status: 'Active' },
];

const doctorsMasterList = [
  { id: 'DOC-01', name: 'Dr. Aarav Sharma', title: 'Senior General Physician', room: 'Cabinet 102', todayVolume: 12, status: 'Available' },
  { id: 'DOC-02', name: 'Dr. Priya Nair', title: 'Chief Cardiologist', room: 'Cabinet 105', todayVolume: 8, status: 'In Consultation' },
  { id: 'DOC-03', name: 'Dr. Sanjay Gupta', title: 'Orthopedic Surgeon', room: 'Cabinet 201', todayVolume: 6, status: 'Available' },
  { id: 'DOC-04', name: 'Dr. Ananya Roy', title: 'Dermatologist', room: 'Cabinet 108', todayVolume: 9, status: 'Available' },
];

const billingLedgerPreview = [
  { invId: 'INV-4091', date: '23 Mar 2026', patient: 'Ananya Patel', service: 'Consultation & Lab Test', amount: '₹1,500', method: 'UPI', status: 'Paid' },
  { invId: 'INV-4092', date: '23 Mar 2026', patient: 'Rohan Mehta', service: 'Follow-up & ECG Review', amount: '₹2,200', method: 'Credit Card', status: 'Paid' },
  { invId: 'INV-4093', date: '23 Mar 2026', patient: 'Meera Iyer', service: 'Orthopedic Consultation', amount: '₹1,000', method: 'Cash', status: 'Pending' },
  { invId: 'INV-4094', date: '22 Mar 2026', patient: 'Kabir Singh', service: 'Blood Panel & Diagnostic', amount: '₹3,400', method: 'Insurance', status: 'In Process' },
];

function AdminDashboard() {
  return (
    <div className="admin-dashboard-view fade-up">
      {/* Bold Master Control Hero Header */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> CLINIC MASTER CONTROL HUB
          </div>
          <h1 className="admin-hero-title">
            CareSync <em>Master Analytics & Administration</em>
          </h1>
          <p className="admin-hero-desc">
            Real-time financial telemetry, revenue breakdown, patient directory, doctor cabinet roster, and transaction ledgers.
          </p>

          <div className="admin-hero-actions">
            <Link to="/admin/doctors" className="primary-button mint-glow-cta">
              <UserPlus className="icon-sm inline-icon" /> <span>Provision New Doctor</span>
            </Link>
            <Link to="/admin/patients" className="secondary-button light-glass-btn">
              <Users className="icon-sm inline-icon" /> <span>Manage Patients Directory</span>
            </Link>
            <Link to="/admin/billing" className="secondary-button light-glass-btn">
              <Receipt className="icon-sm inline-icon" /> <span>Financial Ledger</span>
            </Link>
          </div>
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">Total Monthly Revenue</span>
            <strong className="stat-glass-value text-mint">
              <IndianRupee className="icon-sm inline-icon" /> 4,85,000
            </strong>
            <span className="stat-glass-growth">
              <ArrowUpRight className="icon-xs inline-icon text-mint" /> +18.4% vs last month
            </span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Active Registered Patients</span>
            <strong className="stat-glass-value">1,420</strong>
            <span className="stat-glass-growth text-light">99.8% Patient Retention</span>
          </div>
        </div>
      </section>

      {/* Operational Metrics Bar */}
      <section className="admin-metrics-row">
        <div className="admin-metric-card">
          <div className="metric-icon-wrap"><Users className="icon-md text-teal" /></div>
          <div>
            <span className="metric-label">Total Patients</span>
            <strong className="metric-value">1,420</strong>
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="metric-icon-wrap"><Stethoscope className="icon-md text-teal" /></div>
          <div>
            <span className="metric-label">Practicing Doctors</span>
            <strong className="metric-value">16 Active</strong>
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="metric-icon-wrap"><Clock className="icon-md text-teal" /></div>
          <div>
            <span className="metric-label">Consultations Today</span>
            <strong className="metric-value">42 Visits</strong>
          </div>
        </div>

        <div className="admin-metric-card">
          <div className="metric-icon-wrap"><Building2 className="icon-md text-teal" /></div>
          <div>
            <span className="metric-label">Active Cabinets</span>
            <strong className="metric-value">08 Operating</strong>
          </div>
        </div>
      </section>

      {/* Financial Analytics & Revenue Breakdown Section */}
      <section className="admin-analytics-grid">
        {/* Department Revenue Breakdown */}
        <div className="admin-card analytics-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">REVENUE DISTRIBUTION</p>
              <h2>Earnings by Medical Department</h2>
            </div>
            <span className="status-badge status-confirmed">March 2026</span>
          </div>

          <div className="dept-revenue-list">
            {deptRevenue.map((dept) => (
              <div className="dept-revenue-row" key={dept.name}>
                <div className="dept-row-info">
                  <strong>{dept.name}</strong>
                  <span className="dept-row-amount">{dept.amount} <small>({dept.percent}%)</small></span>
                </div>
                <div className="dept-progress-bar">
                  <div className="dept-progress-fill" style={{ width: `${dept.percent}%`, backgroundColor: dept.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Gateway Distribution */}
        <div className="admin-card analytics-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">PAYMENT TELEMETRY</p>
              <h2>Payment Method Breakdown</h2>
            </div>
            <CreditCard className="icon-sm text-teal" />
          </div>

          <div className="payment-methods-list">
            {paymentMethods.map((pm) => (
              <div className="payment-method-item" key={pm.method}>
                <div className="payment-item-top">
                  <div>
                    <strong>{pm.method}</strong>
                    <small>{pm.count}</small>
                  </div>
                  <strong className="payment-amount">{pm.amount}</strong>
                </div>
                <div className="dept-progress-bar">
                  <div className="dept-progress-fill mint-fill" style={{ width: `${pm.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Patient & Doctor Control Grids */}
      <section className="admin-tables-grid">
        {/* Master Patient Directory */}
        <div className="admin-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">PATIENTS DIRECTORY</p>
              <h2>Recent Patient Admissions</h2>
            </div>
            <Link to="/admin/patients" className="link-action">View All Patients →</Link>
          </div>

          <div className="table-responsive">
            <table className="care-table">
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Patient Name</th>
                  <th>Attending Doctor</th>
                  <th>Last Visit</th>
                  <th>Total Billed</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentPatientsMaster.map((p) => (
                  <tr key={p.id}>
                    <td className="font-mono text-muted">{p.id}</td>
                    <td>
                      <strong>{p.name}</strong>
                      <small className="block-date text-muted">{p.age}</small>
                    </td>
                    <td>{p.doctor}</td>
                    <td>{p.visit}</td>
                    <td><strong className="amount-text">{p.totalSpent}</strong></td>
                    <td>
                      <span className="status-badge status-confirmed">{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Master Doctor Roster */}
        <div className="admin-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">PRACTICING DOCTORS</p>
              <h2>Doctor Cabinet Roster</h2>
            </div>
            <Link to="/admin/doctors" className="link-action">Manage Doctors →</Link>
          </div>

          <div className="table-responsive">
            <table className="care-table">
              <thead>
                <tr>
                  <th>Doctor Name</th>
                  <th>Specialty Title</th>
                  <th>Cabinet Room</th>
                  <th>Today Volume</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {doctorsMasterList.map((doc) => (
                  <tr key={doc.id}>
                    <td><strong>{doc.name}</strong></td>
                    <td>{doc.title}</td>
                    <td><span className="room-tag">{doc.room}</span></td>
                    <td><strong>{doc.todayVolume} Patients</strong></td>
                    <td>
                      <span className={`status-badge status-${doc.status.toLowerCase().replace(' ', '-')}`}>
                        {doc.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Financial Transaction Ledger Section */}
      <section className="admin-card full-width-card">
        <div className="card-heading">
          <div>
            <p className="eyebrow">FINANCIAL LEDGER</p>
            <h2>Recent Payment Transactions</h2>
          </div>
          <Link to="/admin/billing" className="primary-button-sm">
            <FileText className="icon-xs inline-icon" /> <span>Full Billing Ledger</span>
          </Link>
        </div>

        <div className="table-responsive">
          <table className="care-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Date</th>
                <th>Patient Name</th>
                <th>Billed Services</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {billingLedgerPreview.map((inv) => (
                <tr key={inv.invId}>
                  <td className="font-mono text-muted">{inv.invId}</td>
                  <td>{inv.date}</td>
                  <td><strong>{inv.patient}</strong></td>
                  <td>{inv.service}</td>
                  <td><strong className="amount-text">{inv.amount}</strong></td>
                  <td><span className="method-tag">{inv.method}</span></td>
                  <td>
                    <span className={`status-badge status-${inv.status.toLowerCase().replace(' ', '-')}`}>
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
