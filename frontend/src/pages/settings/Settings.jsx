import React, { useState } from 'react';

function Settings() {
  const [activeTab, setActiveTab] = useState('Clinic');

  return (
    <div className="page-container fade-up">
      {/* Header */}
      <div className="page-header">
        <div>
          <p className="eyebrow">SYSTEM CONFIGURATION</p>
          <h1>Clinic Settings</h1>
          <p className="subtext">Configure clinic details, doctor schedules, security, and preferences.</p>
        </div>
        <button className="primary-button" type="button">
          Save Changes <span>→</span>
        </button>
      </div>

      {/* Settings Container */}
      <div className="settings-layout">
        {/* Settings Navigation Tabs */}
        <aside className="settings-tabs-card">
          <button
            type="button"
            className={`settings-tab ${activeTab === 'Clinic' ? 'active' : ''}`}
            onClick={() => setActiveTab('Clinic')}
          >
            <span>🏥</span> Clinic Profile
          </button>
          <button
            type="button"
            className={`settings-tab ${activeTab === 'Hours' ? 'active' : ''}`}
            onClick={() => setActiveTab('Hours')}
          >
            <span>⏰</span> Working Hours
          </button>
          <button
            type="button"
            className={`settings-tab ${activeTab === 'Notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('Notifications')}
          >
            <span>🔔</span> Notifications
          </button>
          <button
            type="button"
            className={`settings-tab ${activeTab === 'Security' ? 'active' : ''}`}
            onClick={() => setActiveTab('Security')}
          >
            <span>🔒</span> Security & Privacy
          </button>
        </aside>

        {/* Settings Panel Content */}
        <main className="settings-content-card">
          {activeTab === 'Clinic' && (
            <form className="settings-form" onSubmit={(e) => e.preventDefault()}>
              <h2>Clinic Information</h2>
              <p className="form-sub">Update basic details shown on patient receipts and prescriptions.</p>

              <div className="two-fields">
                <label>
                  Clinic Name
                  <input type="text" defaultValue="CareSync Multi-Specialty Clinic" />
                </label>
                <label>
                  Registration Number
                  <input type="text" defaultValue="REG-2026-MED-9941" />
                </label>
              </div>

              <div className="two-fields">
                <label>
                  Contact Email
                  <input type="email" defaultValue="contact@caresync.com" />
                </label>
                <label>
                  Phone Number
                  <input type="text" defaultValue="+91 98765 00000" />
                </label>
              </div>

              <label>
                Clinic Address
                <input type="text" defaultValue="Suite 402, CareSync Healthcare Tower, Bandra West, Mumbai" />
              </label>

              <div className="form-actions-row">
                <button type="submit" className="primary-button">
                  Save Clinic Profile <span>→</span>
                </button>
              </div>
            </form>
          )}

          {activeTab === 'Hours' && (
            <div className="settings-section">
              <h2>Working Hours & Consultation Slots</h2>
              <p className="form-sub">Default operating schedule for appointment bookings.</p>
              
              <div className="hours-grid">
                {['Monday - Friday', 'Saturday', 'Sunday'].map((day, i) => (
                  <div className="hours-row" key={day}>
                    <strong>{day}</strong>
                    <span>{i === 2 ? 'Emergency Only' : '09:00 AM - 08:00 PM'}</span>
                    <button type="button" className="btn-action-ghost">Edit</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Notifications' && (
            <div className="settings-section">
              <h2>Notification Preferences</h2>
              <p className="form-sub">Choose how updates and alerts are dispatched.</p>
              
              <div className="checkbox-list">
                <label className="checkbox">
                  <input type="checkbox" defaultChecked />
                  <span>SMS reminders for patient appointments</span>
                </label>
                <label className="checkbox">
                  <input type="checkbox" defaultChecked />
                  <span>Email notifications for emergency queue calls</span>
                </label>
                <label className="checkbox">
                  <input type="checkbox" defaultChecked />
                  <span>Daily automated billing summary reports</span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'Security' && (
            <div className="settings-section">
              <h2>Security & Encryption</h2>
              <p className="form-sub">Manage data encryption and staff access privileges.</p>

              <div className="security-status-box">
                <span className="sparkle">✦</span>
                <div>
                  <strong>HIPAA Compliant End-to-End Encryption</strong>
                  <small>Patient records and medical charts are encrypted with AES-256 standards.</small>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Settings;