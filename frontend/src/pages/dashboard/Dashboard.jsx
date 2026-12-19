import React from 'react';
import { Users, Calendar, Clock, IndianRupee, Plus, ArrowRight, MoreHorizontal } from 'lucide-react';

function Dashboard() {
  const appointments = [
    ['09:00 AM', 'Ananya Patel', 'General Checkup', 'AP', 'Confirmed'],
    ['10:30 AM', 'Rohan Mehta', 'Follow-up Visit', 'RM', 'In Progress'],
    ['11:15 AM', 'Meera Iyer', 'Consultation', 'MI', 'Waiting'],
    ['12:00 PM', 'Kabir Singh', 'Lab Results Review', 'KS', 'Confirmed'],
  ];

  return (
    <div className="dashboard-page fade-up">
      {/* Page Header */}
      <section className="dashboard-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Clinic at a Glance</h1>
          <p className="subtext">Here’s what’s happening at CareSync clinic today.</p>
        </div>
        <button className="primary-button new-appointment-btn" type="button">
          <Plus className="icon-sm" /> <span>New Appointment</span>
        </button>
      </section>

      {/* Stats Summary Grid */}
      <section className="stat-grid">
        <Stat 
          color="teal" 
          Icon={Users} 
          label="Total Patients" 
          value="1,248" 
          note="↑ 8.2% from last month" 
        />
        <Stat 
          color="coral" 
          Icon={Calendar} 
          label="Today's Appointments" 
          value="24" 
          note="↑ 12% from yesterday" 
        />
        <Stat 
          color="violet" 
          Icon={Clock} 
          label="In Waiting Room" 
          value="08" 
          note="Average wait time 14 min" 
        />
        <Stat 
          color="amber" 
          Icon={IndianRupee} 
          label="Today's Revenue" 
          value="₹18,450" 
          note="↑ 5.6% from yesterday" 
        />
      </section>

      {/* Main Dashboard Section */}
      <section className="dashboard-grid">
        {/* Today's Appointments Card */}
        <article className="dashboard-card appointments-card">
          <div className="card-heading">
            <div>
              <h2>Today’s Appointments</h2>
              <p className="card-sub">Monday, 23 March</p>
            </div>
            <a href="/appointments" className="link-action">
              <span>View Calendar</span> <ArrowRight className="icon-xs inline-icon" />
            </a>
          </div>

          <div className="appointment-list">
            {appointments.map(([time, name, type, initials, status], i) => (
              <div className="appointment-row" key={name}>
                <time className="appointment-time">{time}</time>
                <span className={`patient-avatar avatar-${i}`}>{initials}</span>
                <div className="patient-meta">
                  <strong>{name}</strong>
                  <small>{type}</small>
                </div>
                <span className={`status-badge status-${status.toLowerCase().replace(' ', '-')}`}>
                  <i className="pulse-dot-mini" /> {status}
                </span>
                <button type="button" className="icon-more-btn" aria-label={`Options for ${name}`}>
                  <MoreHorizontal className="icon-xs" />
                </button>
              </div>
            ))}
          </div>

          <button className="view-all-btn" type="button">
            <span>View All Appointments</span> <ArrowRight className="icon-sm inline-icon" />
          </button>
        </article>

        {/* Schedule Overview Widget */}
        <Schedule />
      </section>

      {/* Bottom Section */}
      <section className="bottom-grid">
        {/* Patient Activity Card */}
        <article className="dashboard-card activity-card">
          <div className="card-heading">
            <div>
              <h2>Patient Trends & Activity</h2>
              <p className="card-sub">Weekly Overview</p>
            </div>
            <a href="/patients" className="link-action">
              <span>View Patient List</span> <ArrowRight className="icon-xs inline-icon" />
            </a>
          </div>

          <div className="activity">
            <div className="activity-line">
              <span className="activity-label">Patients</span>
              {[20, 38, 28, 65, 50, 86, 61].map((h, i) => (
                <div className="bar-wrapper" key={i}>
                  <i className={`bar-fill ${i === 5 ? 'active' : ''}`} style={{ height: `${h}%` }} />
                </div>
              ))}
            </div>

            <div className="activity-summary">
              <span><b>184</b> new patients this week</span>
              <span className="highlight-badge"><b>+14.5%</b> vs last week</span>
            </div>
          </div>
        </article>

        {/* Quick Actions Card */}
        <article className="dashboard-card quick-actions-card">
          <p className="eyebrow">QUICK ACTIONS</p>
          <h2>Keep Things Moving</h2>
          <p className="quick-desc">Frequently used clinic workflows:</p>
          
          <div className="quick-actions-btns">
            <button className="quick-action-btn" type="button">
              <Plus className="icon-sm" /> Add New Patient <ArrowRight className="arrow icon-sm" />
            </button>
            <button className="quick-action-btn" type="button">
              <Calendar className="icon-sm" /> Book Appointment <ArrowRight className="arrow icon-sm" />
            </button>
            <button className="quick-action-btn" type="button">
              <Clock className="icon-sm" /> Call Next Queue <ArrowRight className="arrow icon-sm" />
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}

function Stat({ color, Icon, label, value, note }) {
  return (
    <article className={`stat-card stat-${color}`}>
      <div className="stat-header">
        <div className="stat-icon"><Icon className="icon-md" /></div>
        <button type="button" className="stat-more" aria-label="More details">
          <MoreHorizontal className="icon-xs" />
        </button>
      </div>
      <div className="stat-body">
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{value}</strong>
        <small className="stat-note">{note}</small>
      </div>
    </article>
  );
}

function Schedule() {
  const bars = [38, 70, 51, 87, 61, 30, 43];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <aside className="dashboard-card schedule-card">
      <div className="card-heading">
        <div>
          <h2>Weekly Capacity</h2>
          <p className="card-sub">Slot utilization</p>
        </div>
        <button className="icon-more-btn" type="button" aria-label="Schedule options">
          <MoreHorizontal className="icon-xs" />
        </button>
      </div>

      <div className="week-chart">
        <div className="chart-columns">
          {bars.map((h, i) => (
            <div className={`chart-col ${i === 3 ? 'active-bar' : ''}`} key={i}>
              <span className="col-bar" style={{ height: `${h}%` }} />
            </div>
          ))}
        </div>
        <div className="chart-days">
          {days.map((d, i) => (
            <span className={`day-label ${i === 3 ? 'active-day' : ''}`} key={d}>
              {d}
            </span>
          ))}
        </div>
      </div>

      <div className="schedule-bottom">
        <span className="legend-item">
          <i className="dot teal-dot" /> Booked <b>126</b>
        </span>
        <span className="legend-item">
          <i className="dot mint-dot" /> Available <b>34</b>
        </span>
      </div>
    </aside>
  );
}

export default Dashboard;
