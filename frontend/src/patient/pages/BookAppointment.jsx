import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Stethoscope, Calendar, Clock, CheckCircle2, ShieldCheck, HeartPulse, 
  MapPin, Award, User, Printer, XCircle 
} from 'lucide-react';

const departments = [
  { id: 'general', name: 'General Medicine', docsCount: 4, icon: Stethoscope },
  { id: 'cardio', name: 'Cardiology', docsCount: 3, icon: HeartPulse },
  { id: 'ortho', name: 'Orthopedics', docsCount: 2, icon: Award },
  { id: 'derm', name: 'Dermatology', docsCount: 3, icon: User },
];

const doctorOptions = [
  { id: 'DOC-01', name: 'Dr. Aarav Sharma', title: 'Senior Physician (M.D.)', dept: 'general', exp: '14 Yrs Exp', rating: '4.9 ★', room: 'Cabinet 102', initials: 'AS' },
  { id: 'DOC-02', name: 'Dr. Priya Nair', title: 'Chief Cardiologist', dept: 'cardio', exp: '10 Yrs Exp', rating: '4.8 ★', room: 'Cabinet 105', initials: 'PN' },
  { id: 'DOC-03', name: 'Dr. Sanjay Gupta', title: 'Orthopedic Surgeon', dept: 'ortho', exp: '16 Yrs Exp', rating: '4.9 ★', room: 'Cabinet 201', initials: 'SG' },
  { id: 'DOC-04', name: 'Dr. Ananya Roy', title: 'Dermatologist', dept: 'derm', exp: '8 Yrs Exp', rating: '4.7 ★', room: 'Cabinet 108', initials: 'AR' },
];

const timeSlots = [
  { id: '0900', time: '09:00 AM', period: 'Morning' },
  { id: '1030', time: '10:30 AM', period: 'Morning' },
  { id: '1115', time: '11:15 AM', period: 'Morning' },
  { id: '0230', time: '02:30 PM', period: 'Afternoon' },
  { id: '0400', time: '04:00 PM', period: 'Evening' },
];

const weekDates = [
  { id: '2026-03-23', day: 'Mon', dateNum: '23', month: 'Mar', slotsFree: 3, status: 'Available' },
  { id: '2026-03-24', day: 'Tue', dateNum: '24', month: 'Mar', slotsFree: 4, status: 'Available' },
  { id: '2026-03-25', day: 'Wed', dateNum: '25', month: 'Mar', slotsFree: 2, status: 'Available' },
  { id: '2026-03-26', day: 'Thu', dateNum: '26', month: 'Mar', slotsFree: 0, status: 'Fully Booked' },
  { id: '2026-03-27', day: 'Fri', dateNum: '27', month: 'Mar', slotsFree: 5, status: 'Available' },
  { id: '2026-03-28', day: 'Sat', dateNum: '28', month: 'Mar', slotsFree: 1, status: 'Available' },
  { id: '2026-03-29', day: 'Sun', dateNum: '29', month: 'Mar', slotsFree: 0, status: 'Clinic Off' },
];

// Doctor booked slots mapping (slots already booked by patients)
const bookedSlotsByDoctor = {
  'DOC-01': ['0900', '1115'], // Dr. Aarav Sharma (09:00 AM & 11:15 AM booked)
  'DOC-02': ['1030'],         // Dr. Priya Nair (10:30 AM booked)
  'DOC-03': ['0230', '0400'], // Dr. Sanjay Gupta (02:30 PM & 04:00 PM booked)
  'DOC-04': ['0900'],         // Dr. Ananya Roy (09:00 AM booked)
};

function BookAppointment() {
  const [selectedDept, setSelectedDept] = useState('general');
  const [selectedDoc, setSelectedDoc] = useState('DOC-01');
  const [bookingDate, setBookingDate] = useState('2026-03-23');
  const [selectedSlot, setSelectedSlot] = useState('1030');
  const [visitReason, setVisitReason] = useState('Routine Annual Health Assessment');
  const [submitted, setSubmitted] = useState(false);

  const activeDoctor = doctorOptions.find((d) => d.id === selectedDoc) || doctorOptions[0];
  const activeSlot = timeSlots.find((s) => s.id === selectedSlot) || timeSlots[1];
  const activeDateObj = weekDates.find((w) => w.id === bookingDate) || weekDates[0];
  const doctorBookedList = bookedSlotsByDoctor[selectedDoc] || [];

  const handleSelectDoctor = (docId) => {
    setSelectedDoc(docId);
    const docBooked = bookedSlotsByDoctor[docId] || [];
    if (docBooked.includes(selectedSlot)) {
      const firstFree = timeSlots.find((s) => !docBooked.includes(s.id));
      if (firstFree) setSelectedSlot(firstFree.id);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (doctorBookedList.includes(selectedSlot)) return;
    setSubmitted(true);
  };

  return (
    <div className="page-container fade-up">
      {/* Bold Hero Showcase Banner */}
      <section className="admin-master-hero">
        <div className="admin-hero-content">
          <div className="eyebrow-bold-chip">
            <ShieldCheck className="icon-xs text-mint inline-icon" /> ONLINE CONSULTATION SCHEDULER
          </div>
          <h1 className="admin-hero-title">
            Book Doctor Consultation & <em>Appointments</em>
          </h1>
          <p className="admin-hero-desc">
            Select specialty department, choose practicing consultant, pick convenient available time slot, and generate instant appointment tokens.
          </p>

          <div className="admin-hero-actions">
            <Link to="/patient/appointments" className="secondary-button light-glass-btn">
              <Calendar className="icon-sm inline-icon" /> <span>View My Calendar</span>
            </Link>
          </div>
        </div>

        <div className="admin-hero-stats">
          <div className="admin-stat-glass-card pop-scale">
            <span className="stat-glass-label">NABH Certified Medical Staff</span>
            <strong className="stat-glass-value text-mint">100% Verified</strong>
            <span className="stat-glass-growth">Instant Cabinet Token Lock</span>
          </div>

          <div className="admin-stat-glass-card pop-scale stagger-1">
            <span className="stat-glass-label">Average Wait Time</span>
            <strong className="stat-glass-value">&lt; 10 Mins</strong>
            <span className="stat-glass-growth text-light">Real-Time Cabinet Queue</span>
          </div>
        </div>
      </section>

      {/* Logged in patient identifier card */}
      <div className="patient-active-badge mb-4">
        <User className="icon-xs inline-icon text-teal" />
        <span>Booking for Patient: <strong>Ananya Patel (#PT-1001)</strong> • Female, 28 Yrs • Blood Group: O+</span>
      </div>

      {submitted ? (
        /* Confirmation Screen */
        <div className="table-controls-card fade-up">
          <div className="booking-success-box text-center" style={{ padding: '40px 20px' }}>
            <div className="success-icon-wrap mb-3" style={{ display: 'inline-grid', placeItems: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(122, 232, 202, 0.15)', color: '#137c70', margin: '0 auto' }}>
              <CheckCircle2 className="icon-lg" />
            </div>
            <h2 className="font-serif text-teal" style={{ fontSize: '28px', margin: '12px 0 6px' }}>
              Appointment Confirmed!
            </h2>
            <p className="subtext" style={{ fontSize: '15px', color: '#4b6b69', maxWidth: '520px', margin: '0 auto 24px' }}>
              Your consultation booking with <strong>{activeDoctor.name}</strong> is locked for <strong>{activeDateObj.day}, {activeDateObj.dateNum} {activeDateObj.month} 2026 at {activeSlot.time}</strong> in <strong>{activeDoctor.room}</strong>.
            </p>

            {/* Ticket Card Preview */}
            <div className="upcoming-appointment-ticket mb-4" style={{ maxWidth: '640px', margin: '0 auto 24px', textAlign: 'left' }}>
              <div className="ticket-header-row">
                <div className="ticket-doctor-profile">
                  <div className="ticket-doctor-avatar">{activeDoctor.initials}</div>
                  <div className="ticket-doctor-info">
                    <h3>{activeDoctor.name}</h3>
                    <p>{activeDoctor.title}</p>
                  </div>
                </div>
                <div className="ticket-time-chip">
                  <strong>{activeSlot.time}</strong>
                  <small>{activeDateObj.day}, {activeDateObj.dateNum} {activeDateObj.month} 2026</small>
                </div>
              </div>
              <div className="ticket-details-grid">
                <div className="ticket-detail-item">
                  <small>Cabinet Room</small>
                  <strong className="text-mint"><MapPin className="icon-xs inline-icon" /> {activeDoctor.room}</strong>
                </div>
                <div className="ticket-detail-item">
                  <small>Token ID</small>
                  <strong className="font-mono text-mint">#TK-108</strong>
                </div>
                <div className="ticket-detail-item">
                  <small>Patient Name</small>
                  <strong>Ananya Patel</strong>
                </div>
                <div className="ticket-detail-item">
                  <small>Status</small>
                  <strong className="text-mint"><CheckCircle2 className="icon-xs inline-icon" /> Confirmed</strong>
                </div>
              </div>
            </div>

            <div className="btn-group-center" style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <Link to="/patient/appointments" className="primary-button mint-glow-cta">
                <Calendar className="icon-xs inline-icon" /> <span>View Calendar</span>
              </Link>
              <button className="secondary-button" type="button" onClick={() => window.print()}>
                <Printer className="icon-xs inline-icon" /> <span>Print Ticket</span>
              </button>
              <button className="btn-action-ghost" type="button" onClick={() => setSubmitted(false)}>
                Book Another
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Booking Workflow Form */
        <form onSubmit={handleSubmit} className="booking-workflow-form">
          {/* Step 1: Department Selector Cards */}
          <div className="table-controls-card mb-4">
            <div className="card-heading">
              <div>
                <h2>Step 1: Select Specialty Department</h2>
                <p className="card-sub">Choose medical discipline for your assessment</p>
              </div>
            </div>

            <div className="dept-cards-grid">
              {departments.map((dept) => {
                const IconComponent = dept.icon;
                const isSelected = selectedDept === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    className={`dept-selector-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedDept(dept.id);
                      const availableDoc = doctorOptions.find((d) => d.dept === dept.id);
                      if (availableDoc) handleSelectDoctor(availableDoc.id);
                    }}
                  >
                    <div className="dept-icon-circle">
                      <IconComponent className="icon-sm" />
                    </div>
                    <strong>{dept.name}</strong>
                    <small>{dept.docsCount} Doctors Available</small>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Doctor Roster Cards */}
          <div className="table-controls-card mb-4">
            <div className="card-heading">
              <div>
                <h2>Step 2: Choose Practicing Doctor</h2>
                <p className="card-sub">Physicians available in General Medicine</p>
              </div>
            </div>

            <div className="doctor-selector-grid">
              {doctorOptions
                .filter((d) => d.dept === selectedDept)
                .map((doc) => {
                  const isSelected = selectedDoc === doc.id;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      className={`doc-selector-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleSelectDoctor(doc.id)}
                    >
                      <div className="doc-avatar-wrap">
                        <span className="doc-avatar-initials">{doc.initials}</span>
                        {isSelected && <CheckCircle2 className="selected-check-badge icon-xs" />}
                      </div>
                      <div className="doc-meta-info">
                        <h3>{doc.name}</h3>
                        <p className="doc-title-sub">{doc.title}</p>
                        <div className="doc-badges-row">
                          <span className="badge-chip">{doc.exp}</span>
                          <span className="badge-chip rating">{doc.rating}</span>
                          <span className="badge-chip room">{doc.room}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Step 3: 7-Day Weekly Date Strip & Reason */}
          <div className="table-controls-card mb-4">
            <div className="card-heading">
              <div>
                <h2>Step 3: Select Consultation Date (1-Week Schedule)</h2>
                <p className="card-sub">Choose date for {activeDoctor.name}'s availability</p>
              </div>
            </div>

            {/* Interactive 7-Day Date Strip */}
            <div className="week-date-wrapper mb-4">
              <span className="filter-label mb-2 block">Doctor Availability for Next 7 Days:</span>
              <div className="week-date-strip">
                {weekDates.map((item) => {
                  const isSelected = bookingDate === item.id;
                  const isDisabled = item.slotsFree === 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isDisabled}
                      className={`week-date-card ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
                      onClick={() => !isDisabled && setBookingDate(item.id)}
                    >
                      <span className="week-day-name">{item.day}</span>
                      <strong className="week-date-number">{item.dateNum}</strong>
                      <span className="week-month-name">{item.month}</span>
                      <span className={`week-avail-badge ${item.slotsFree > 0 ? 'free' : 'busy'}`}>
                        {item.slotsFree > 0 ? `${item.slotsFree} Free` : item.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-4">
              <label>
                Reason for Visit / Main Symptoms
                <div className="input-with-icon">
                  <Stethoscope className="input-icon" />
                  <input
                    type="text"
                    placeholder="e.g. Annual routine health checkup, fever, headache..."
                    value={visitReason}
                    onChange={(e) => setVisitReason(e.target.value)}
                    required
                  />
                </div>
              </label>
            </div>

            {/* Time Slot Picker */}
            <div className="time-slots-wrapper">
              <span className="filter-label mb-2 block">Select Available Time Slot for {activeDoctor.name}:</span>
              <div className="time-slots-grid">
                {timeSlots.map((slot) => {
                  const isBooked = doctorBookedList.includes(slot.id);
                  const isSelected = selectedSlot === slot.id && !isBooked;

                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={isBooked}
                      className={`time-slot-btn ${isSelected ? 'selected' : ''} ${isBooked ? 'disabled' : ''}`}
                      onClick={() => !isBooked && setSelectedSlot(slot.id)}
                    >
                      {isBooked ? <XCircle className="icon-xs inline-icon text-muted" /> : <Clock className="icon-xs inline-icon" />}
                      <span>{slot.time}</span>
                      {isBooked ? (
                        <span className="booked-badge">Booked</span>
                      ) : (
                        <span className="available-badge">Available</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Booking Summary & Instant Action */}
          <div className="booking-summary-bar">
            <div className="summary-info">
              <small>BOOKING SUMMARY</small>
              <strong>{activeDoctor.name} • {activeSlot.time} ({activeDateObj.day}, {activeDateObj.dateNum} {activeDateObj.month})</strong>
              <p><MapPin className="icon-xs inline-icon text-mint" /> {activeDoctor.room} • Patient: Ananya Patel</p>
            </div>
            <button 
              type="submit" 
              className="primary-button mint-glow-cta"
              disabled={doctorBookedList.includes(selectedSlot)}
            >
              <CheckCircle2 className="icon-sm inline-icon" /> <span>Confirm Booking</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default BookAppointment;
