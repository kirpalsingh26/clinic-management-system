import React from 'react';
import Prescription from '../../pages/prescriptions/Prescription';

function PatientPrescriptions() {
  return <Prescription isPatientPortal={true} patientName="Ananya Patel" />;
}

export default PatientPrescriptions;
