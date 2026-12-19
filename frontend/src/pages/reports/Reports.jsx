import React, { useState } from 'react';
import { 
  Printer, Download, Activity, CheckCircle2, 
  Sparkles, User, Pill 
} from 'lucide-react';
import { HeartIcon } from '../../components/layout/Sidebar';

const patientMedicalDatabase = {
  'PT-1001': {
    id: 'PT-1001',
    name: 'Ananya Patel',
    age: 28,
    gender: 'Female',
    blood: 'O+',
    phone: '+91 98765 43210',
    email: 'ananya.patel@example.com',
    attendingDoctor: 'Dr. Aarav Sharma',
    doctorTitle: 'Senior General Physician (M.D.)',
    reportDate: '23 March 2026',
    reportId: 'RPT-2026-1001',
    vitals: {
      bp: '118/76 mmHg',
      heartRate: '72 bpm',
      spo2: '99%',
      temp: '98.4 °F',
      weight: '58 kg',
      bmi: '21.3 (Normal)',
    },
    diagnosis: 'Routine Health Screening & General Fitness Assessment',
    symptoms: 'Mild fatigue during evenings, no chronic chest pain or shortness of breath.',
    clinicalNotes: 'Patient is in overall excellent physical condition. Cardiovascular and respiratory examinations are normal. Recommended increased hydration and routine vitamin supplements.',
    labResults: [
      { test: 'Hemoglobin (Hb)', result: '13.5 g/dL', normalRange: '12.0 - 15.5 g/dL', status: 'Normal' },
      { test: 'Fasting Blood Sugar (FBS)', result: '92 mg/dL', normalRange: '70 - 99 mg/dL', status: 'Normal' },
      { test: 'Total Cholesterol', result: '175 mg/dL', normalRange: '< 200 mg/dL', status: 'Normal' },
      { test: 'Thyroid Stimulating Hormone (TSH)', result: '2.1 mIU/L', normalRange: '0.4 - 4.0 mIU/L', status: 'Normal' },
    ],
    medications: [
      { name: 'Multivitamin Complex', dosage: '1 tablet once daily', duration: '30 Days' },
      { name: 'Vitamin D3 60,000 IU', dosage: '1 capsule weekly', duration: '4 Weeks' },
    ],
    nextFollowUp: '23 September 2026',
  },

  'PT-1002': {
    id: 'PT-1002',
    name: 'Rohan Mehta',
    age: 42,
    gender: 'Male',
    blood: 'A+',
    phone: '+91 98123 45678',
    email: 'rohan.mehta@example.com',
    attendingDoctor: 'Dr. Priya Nair',
    doctorTitle: 'Cardiologist (M.D., D.M.)',
    reportDate: '20 March 2026',
    reportId: 'RPT-2026-1002',
    vitals: {
      bp: '138/88 mmHg',
      heartRate: '80 bpm',
      spo2: '98%',
      temp: '98.6 °F',
      weight: '78 kg',
      bmi: '26.1 (Slightly Overweight)',
    },
    diagnosis: 'Stage 1 Essential Hypertension & Hyperlipidemia Review',
    symptoms: 'Occasional morning headaches, mild stress.',
    clinicalNotes: 'Blood pressure slightly elevated compared to previous baseline. Lipid profile indicates mild elevation in LDL. Advised low-sodium DASH diet, 30 min daily brisk walking, and medication compliance.',
    labResults: [
      { test: 'Total Cholesterol', result: '225 mg/dL', normalRange: '< 200 mg/dL', status: 'Elevated' },
      { test: 'LDL Cholesterol', result: '142 mg/dL', normalRange: '< 100 mg/dL', status: 'Elevated' },
      { test: 'Triglycerides', result: '160 mg/dL', normalRange: '< 150 mg/dL', status: 'Borderline' },
      { test: 'Serum Creatinine', result: '0.9 mg/dL', normalRange: '0.7 - 1.3 mg/dL', status: 'Normal' },
    ],
    medications: [
      { name: 'Amlodipine 5mg', dosage: '1 tablet daily at bedtime', duration: '30 Days' },
      { name: 'Atorvastatin 10mg', dosage: '1 tablet nightly after dinner', duration: '30 Days' },
    ],
    nextFollowUp: '20 April 2026',
  },

  'PT-1003': {
    id: 'PT-1003',
    name: 'Meera Iyer',
    age: 35,
    gender: 'Female',
    blood: 'B+',
    phone: '+91 97654 32109',
    email: 'meera.iyer@example.com',
    attendingDoctor: 'Dr. Sanjay Gupta',
    doctorTitle: 'Orthopedic Surgeon (M.S.)',
    reportDate: '18 March 2026',
    reportId: 'RPT-2026-1003',
    vitals: {
      bp: '120/80 mmHg',
      heartRate: '74 bpm',
      spo2: '99%',
      temp: '98.6 °F',
      weight: '62 kg',
      bmi: '22.8 (Normal)',
    },
    diagnosis: 'Post-Arthroscopic Knee Surgery Recovery & Physiotherapy Evaluation',
    symptoms: 'Mild localized knee stiffness after prolonged sitting.',
    clinicalNotes: 'Surgical wound healed completely without signs of inflammation. Quadriceps strength improving well. Advised to continue targeted isometric physical therapy exercises.',
    labResults: [
      { test: 'C-Reactive Protein (CRP)', result: '2.1 mg/L', normalRange: '< 3.0 mg/L', status: 'Normal' },
      { test: 'Erythrocyte Sedimentation Rate (ESR)', result: '12 mm/hr', normalRange: '0 - 20 mm/hr', status: 'Normal' },
      { test: 'Calcium (Serum)', result: '9.6 mg/dL', normalRange: '8.5 - 10.2 mg/dL', status: 'Normal' },
    ],
    medications: [
      { name: 'Ibuprofen 400mg', dosage: '1 tablet as needed for discomfort', duration: '10 Days' },
      { name: 'Calcium + Vit D3 Supplement', dosage: '1 tablet after breakfast', duration: '60 Days' },
    ],
    nextFollowUp: '18 May 2026',
  },
};

function Reports({ isPatientPortal = false, patientId = 'PT-1001' }) {
  const [selectedPatientId, setSelectedPatientId] = useState(isPatientPortal ? patientId : 'PT-1001');
  const [reportType, setReportType] = useState('Full Comprehensive Medical Summary');

  const activeId = isPatientPortal ? patientId : selectedPatientId;
  const patient = patientMedicalDatabase[activeId] || patientMedicalDatabase['PT-1001'];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="page-container fade-up">
      {/* Header Controls */}
      <div className="page-header no-print">
        <div>
          <p className="eyebrow">{isPatientPortal ? 'MY HEALTH RECORDS' : 'PATIENT MEDICAL REPORTS'}</p>
          <h1>{isPatientPortal ? 'My Clinical Health Report' : 'Patient Report Generator'}</h1>
          <p className="subtext">
            {isPatientPortal 
              ? 'View and download your official clinical medical summary issued by your attending physician.' 
              : 'Generate, inspect, and export official clinical health summaries for patients.'}
          </p>
        </div>

        <div className="header-btn-group">
          <button className="secondary-button" type="button" onClick={handlePrint}>
            <Printer className="icon-sm" /> <span>Print Medical Report</span>
          </button>
          <button className="primary-button" type="button" onClick={handlePrint}>
            <Download className="icon-sm" /> <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Patient Selection & Configuration Bar */}
      <div className="table-controls-card no-print">
        <div className="search-filter-group">
          {!isPatientPortal && (
            <div className="form-group-inline">
              <label htmlFor="patient-select" className="filter-label">
                <User className="icon-xs inline-icon" /> Select Patient:
              </label>
              <select
                id="patient-select"
                className="patient-select-dropdown"
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
              >
                <option value="PT-1001">Ananya Patel (#PT-1001)</option>
                <option value="PT-1002">Rohan Mehta (#PT-1002)</option>
                <option value="PT-1003">Meera Iyer (#PT-1003)</option>
              </select>
            </div>
          )}

          {isPatientPortal && (
            <div className="patient-active-badge">
              <User className="icon-xs inline-icon text-teal" />
              <span>Report Patient: <strong>{patient.name} ({patient.id})</strong></span>
            </div>
          )}

          <div className="filter-tabs">
            {['Full Comprehensive Medical Summary', 'Lab Investigation Report', 'Prescription Record'].map((type) => (
              <button
                key={type}
                type="button"
                className={`filter-tab ${reportType === type ? 'active' : ''}`}
                onClick={() => setReportType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Official Patient Medical Report Document Sheet */}
      <div className="medical-report-sheet print-area">
        {/* Letterhead Header */}
        <div className="report-letterhead">
          <div className="letterhead-brand">
            <span className="brand-mark">
              <HeartIcon />
            </span>
            <div className="brand-text">
              <h2>Care<span>Sync</span> Multi-Specialty Clinic</h2>
              <p>Center for Excellence in Integrated Healthcare</p>
              <small>Reg No: MED-MH-2026-99410 • NABH Accredited Facility</small>
            </div>
          </div>

          <div className="report-meta">
            <div className="report-badge">PATIENT MEDICAL REPORT</div>
            <p><strong>Report ID:</strong> <span className="font-mono">{patient.reportId}</span></p>
            <p><strong>Date:</strong> {patient.reportDate}</p>
            <div className="report-barcode">||| | ||||| ||| |||| |||</div>
          </div>
        </div>

        <div className="report-divider-gold" />

        {/* Patient Demographics & Profile Summary */}
        <section className="report-section">
          <h3 className="section-title">1. Patient Profile & Demographics</h3>
          <div className="patient-info-grid">
            <div>
              <span className="info-label">Full Name</span>
              <strong>{patient.name}</strong>
            </div>
            <div>
              <span className="info-label">Patient ID</span>
              <strong className="font-mono">{patient.id}</strong>
            </div>
            <div>
              <span className="info-label">Age / Gender</span>
              <strong>{patient.age} Yrs / {patient.gender}</strong>
            </div>
            <div>
              <span className="info-label">Blood Group</span>
              <strong className="blood-tag-lg">{patient.blood}</strong>
            </div>
            <div>
              <span className="info-label">Contact Number</span>
              <strong>{patient.phone}</strong>
            </div>
            <div>
              <span className="info-label">Attending Doctor</span>
              <strong>{patient.attendingDoctor}</strong>
            </div>
          </div>
        </section>

        {/* Vital Signs Assessment */}
        <section className="report-section">
          <h3 className="section-title">2. Vital Signs & Physiological Measurements</h3>
          <div className="vitals-report-grid">
            <div className="vital-report-box">
              <span>Blood Pressure</span>
              <strong>{patient.vitals.bp}</strong>
              <small className="vital-status"><CheckCircle2 className="icon-xs inline-icon" /> Normal Baseline</small>
            </div>
            <div className="vital-report-box">
              <span>Pulse / Heart Rate</span>
              <strong>{patient.vitals.heartRate}</strong>
              <small className="vital-status"><Activity className="icon-xs inline-icon" /> Regular Rhythm</small>
            </div>
            <div className="vital-report-box">
              <span>Oxygen Saturation</span>
              <strong>{patient.vitals.spo2}</strong>
              <small className="vital-status"><CheckCircle2 className="icon-xs inline-icon" /> Room Air</small>
            </div>
            <div className="vital-report-box">
              <span>Body Temp</span>
              <strong>{patient.vitals.temp}</strong>
              <small className="vital-status"><CheckCircle2 className="icon-xs inline-icon" /> Afebrile</small>
            </div>
            <div className="vital-report-box">
              <span>Body Weight</span>
              <strong>{patient.vitals.weight}</strong>
              <small className="vital-status">BMI: {patient.vitals.bmi}</small>
            </div>
          </div>
        </section>

        {/* Clinical Diagnosis & Remarks */}
        <section className="report-section">
          <h3 className="section-title">3. Clinical Diagnosis & Physician Findings</h3>
          <div className="diagnosis-box">
            <p><strong>Primary Diagnosis:</strong> {patient.diagnosis}</p>
            <p><strong>Presenting Symptoms:</strong> {patient.symptoms}</p>
            <p><strong>Physician Clinical Remarks:</strong> {patient.clinicalNotes}</p>
          </div>
        </section>

        {/* Laboratory & Diagnostic Findings */}
        <section className="report-section">
          <h3 className="section-title">4. Laboratory Investigation Findings</h3>
          <table className="report-table">
            <thead>
              <tr>
                <th>Test / Parameter Name</th>
                <th>Observed Result</th>
                <th>Standard Reference Range</th>
                <th>Clinical Interpretation</th>
              </tr>
            </thead>
            <tbody>
              {patient.labResults.map((lab, i) => (
                <tr key={i}>
                  <td><strong>{lab.test}</strong></td>
                  <td><strong className="font-mono">{lab.result}</strong></td>
                  <td>{lab.normalRange}</td>
                  <td>
                    <span className={`status-badge status-${lab.status.toLowerCase()}`}>
                      {lab.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Prescribed Medications */}
        <section className="report-section">
          <h3 className="section-title">5. Active Prescriptions & Dosage Schedule</h3>
          <table className="report-table">
            <thead>
              <tr>
                <th>Medication Name</th>
                <th>Dosage & Administration</th>
                <th>Treatment Duration</th>
              </tr>
            </thead>
            <tbody>
              {patient.medications.map((med, i) => (
                <tr key={i}>
                  <td><strong><Pill className="icon-xs inline-icon text-teal" /> {med.name}</strong></td>
                  <td>{med.dosage}</td>
                  <td>{med.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Sign-off & Verification Seal */}
        <div className="report-footer-signoff">
          <div className="followup-note">
            <p><strong>Recommended Follow-up Visit:</strong> {patient.nextFollowUp}</p>
            <small>Please bring this medical report during your next consultation.</small>
          </div>

          <div className="doctor-signature-seal">
            <div className="signature-line" />
            <strong>{patient.attendingDoctor}</strong>
            <p>{patient.doctorTitle}</p>
            <small className="seal-tag"><Sparkles className="icon-xs inline-icon" /> Verified Digital Sign-Off • CareSync Clinic</small>
          </div>
        </div>

        {/* Document Footer */}
        <div className="report-document-footer">
          <span>CareSync Health Systems • Official Certified Document</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}

export default Reports;
