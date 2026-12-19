import React from 'react';
import Reports from '../../pages/reports/Reports';

function PatientReports() {
  return <Reports isPatientPortal={true} patientId="PT-1001" />;
}

export default PatientReports;
