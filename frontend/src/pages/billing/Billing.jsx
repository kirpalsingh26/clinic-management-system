import React from 'react';
import { Printer, User, ShieldCheck, IndianRupee, Plus } from 'lucide-react';

const mockInvoices = [
  { id: 'INV-4091', date: '23 Mar 2026', patient: 'Ananya Patel', items: 'General Consultation & Blood Test', amount: '₹1,500', method: 'UPI Payment', status: 'Paid' },
  { id: 'INV-4092', date: '23 Mar 2026', patient: 'Rohan Mehta', items: 'Follow-up & ECG', amount: '₹2,200', method: 'Credit Card', status: 'Paid' },
  { id: 'INV-4093', date: '23 Mar 2026', patient: 'Meera Iyer', items: 'Orthopedic Consultation', amount: '₹1,000', method: 'Cash', status: 'Pending' },
  { id: 'INV-4082', date: '10 Feb 2026', patient: 'Ananya Patel', items: 'Vitamin D Screening & Consultation', amount: '₹2,100', method: 'UPI Payment', status: 'Paid' },
];

function Billing({ isPatientPortal = false, patientName = 'Ananya Patel' }) {
  const baseInvoices = isPatientPortal
    ? mockInvoices.filter((inv) => inv.patient.toLowerCase() === patientName.toLowerCase())
    : mockInvoices;

  return (
    <div className="page-container fade-up">
      {/* Bold Hero Showcase Banner */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> {isPatientPortal ? 'MY BILLING & RECEIPTS' : 'CLINIC FINANCIAL CONTROL'}
          </div>
          <h1 className="admin-hero-title">
            {isPatientPortal ? (
              <>My Payment History & <em>Receipts</em></>
            ) : (
              <>Financial Overview & <em>Billing Ledger</em></>
            )}
          </h1>
          <p className="admin-hero-desc">
            {isPatientPortal
              ? 'Inspect your consultation receipts, diagnostic billing history, and downloadable PDF invoices.'
              : 'Track patient billing ledgers, payment receipts, insurance claims, and real-time revenue telemetry.'}
          </p>

          {!isPatientPortal && (
            <div className="admin-hero-actions">
              <button className="primary-button mint-glow-cta" type="button">
                <Plus className="icon-sm inline-icon" /> <span>Generate New Invoice</span>
              </button>
            </div>
          )}
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">{isPatientPortal ? 'Total Billed Amount' : "Today's Revenue"}</span>
            <strong className="stat-glass-value text-mint">
              <IndianRupee className="icon-sm inline-icon" /> {isPatientPortal ? '3,600' : '18,450'}
            </strong>
            <span className="stat-glass-growth">{isPatientPortal ? '02 Verified Receipts' : '+18.4% vs last month'}</span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Outstanding Balance</span>
            <strong className="stat-glass-value text-mint">₹0.00 Cleared</strong>
            <span className="stat-glass-growth text-light">256-Bit Encrypted Payments</span>
          </div>
        </div>
      </section>

      {/* Invoices Table */}
      <div className="table-controls-card">
        <div className="card-heading">
          {isPatientPortal ? (
            <div className="patient-active-badge">
              <User className="icon-xs inline-icon text-teal" />
              <span>Logged-in Patient: <strong>{patientName} (#PT-1001)</strong></span>
            </div>
          ) : (
            <div>
              <h2>Transaction & Invoice History</h2>
              <p className="card-sub">Real-time payment logs and billing status</p>
            </div>
          )}
        </div>

        <div className="table-responsive">
          <table className="care-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Date</th>
                {!isPatientPortal && <th>Patient Name</th>}
                <th>Services Billed</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {baseInvoices.map((inv, i) => (
                <tr key={inv.id}>
                  <td className="font-mono text-muted">{inv.id}</td>
                  <td>{inv.date}</td>
                  {!isPatientPortal && (
                    <td>
                      <div className="patient-cell">
                        <span className={`patient-avatar avatar-${i % 4}`}>
                          {inv.patient.split(' ').map(n => n[0]).join('')}
                        </span>
                        <strong>{inv.patient}</strong>
                      </div>
                    </td>
                  )}
                  <td>{inv.items}</td>
                  <td><strong className="amount-text">{inv.amount}</strong></td>
                  <td><span className="method-tag">{inv.method}</span></td>
                  <td>
                    <span className={`status-badge status-${inv.status.toLowerCase().replace(' ', '-')}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <button type="button" className="btn-action-ghost" onClick={() => window.print()} title="Print Receipt">
                      <Printer className="icon-xs inline-icon" /> Receipt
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

export default Billing;