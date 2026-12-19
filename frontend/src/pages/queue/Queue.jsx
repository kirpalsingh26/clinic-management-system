import React from 'react';

const mockQueue = [
  { token: 'T-01', patient: 'Rohan Mehta', doctor: 'Dr. Aarav Sharma', room: 'Cabinet 102', checkIn: '10:15 AM', waitTime: '0 min', status: 'In Consultation' },
  { token: 'T-02', patient: 'Meera Iyer', doctor: 'Dr. Sanjay Gupta', room: 'Cabinet 201', checkIn: '10:30 AM', waitTime: '5 min', status: 'Next Up' },
  { token: 'T-03', patient: 'Kabir Singh', doctor: 'Dr. Priya Nair', room: 'Cabinet 105', checkIn: '10:45 AM', waitTime: '12 min', status: 'Waiting' },
  { token: 'T-04', patient: 'Sunita Sharma', doctor: 'Dr. Aarav Sharma', room: 'Cabinet 102', checkIn: '11:00 AM', waitTime: '22 min', status: 'Waiting' },
  { token: 'T-05', patient: 'Aarush Verma', doctor: 'Dr. Ananya Roy', room: 'Cabinet 108', checkIn: '11:10 AM', waitTime: '30 min', status: 'Waiting' },
];

function Queue() {
  return (
    <div className="page-container fade-up">
      {/* Header */}
      <div className="page-header">
        <div>
          <p className="eyebrow">LIVE WAITING ROOM</p>
          <h1>Queue Management</h1>
          <p className="subtext">Real-time patient waiting list, token assignments, and consultation status.</p>
        </div>
        <button className="primary-button" type="button">
          <span>＋</span> Issue New Token
        </button>
      </div>

      {/* Queue Stats Bar */}
      <div className="page-stats-row">
        <div className="mini-stat-card">
          <span className="stat-label">In Waiting Room</span>
          <strong className="stat-value text-coral">08</strong>
        </div>
        <div className="mini-stat-card">
          <span className="stat-label">In Consultation</span>
          <strong className="stat-value text-teal">03</strong>
        </div>
        <div className="mini-stat-card">
          <span className="stat-label">Avg Wait Time</span>
          <strong className="stat-value">14 min</strong>
        </div>
        <div className="mini-stat-card">
          <span className="stat-label">Total Served Today</span>
          <strong className="stat-value">18</strong>
        </div>
      </div>

      {/* Queue Table */}
      <div className="table-controls-card">
        <div className="card-heading">
          <div>
            <h2>Current Queue List</h2>
            <p className="card-sub">Live token order for all active cabinets</p>
          </div>
          <span className="live-pulse-tag"><i className="pulse-dot" /> Live Updating</span>
        </div>

        <div className="table-responsive">
          <table className="care-table">
            <thead>
              <tr>
                <th>Token #</th>
                <th>Patient Name</th>
                <th>Assigned Doctor</th>
                <th>Cabinet Room</th>
                <th>Check-in Time</th>
                <th>Est. Wait</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockQueue.map((item, i) => (
                <tr key={item.token} className={item.status === 'In Consultation' ? 'row-active' : ''}>
                  <td>
                    <span className="token-badge">{item.token}</span>
                  </td>
                  <td>
                    <div className="patient-cell">
                      <span className={`patient-avatar avatar-${i % 4}`}>
                        {item.patient.split(' ').map(n => n[0]).join('')}
                      </span>
                      <strong>{item.patient}</strong>
                    </div>
                  </td>
                  <td><strong>{item.doctor}</strong></td>
                  <td><span className="room-tag">{item.room}</span></td>
                  <td>{item.checkIn}</td>
                  <td>{item.waitTime}</td>
                  <td>
                    <span className={`status-badge status-${item.status.toLowerCase().replace(' ', '-')}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="text-right">
                    {item.status === 'Next Up' && (
                      <button type="button" className="btn-action-primary">Call Patient</button>
                    )}
                    {item.status === 'In Consultation' && (
                      <button type="button" className="btn-action-success">Complete</button>
                    )}
                    {item.status === 'Waiting' && (
                      <button type="button" className="btn-action-ghost">Notify</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-meta-bar">
          <span>{mockQueue.length} patients in queue</span>
          <span>Last updated: just now</span>
        </div>
      </div>
    </div>
  );
}

export default Queue;