import React from 'react';
import Appointments from '../../pages/appointments/Appointments';

function PatientAppointments() {
  return <Appointments isPatientPortal={true} patientName="Ananya Patel" />;
}

export default PatientAppointments;
