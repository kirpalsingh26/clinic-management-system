import { createBrowserRouter, Navigate } from 'react-router-dom';

// Home Page
import Home from '@/pages/Home';

// Auth Pages
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';

// Portal Selector Landing Page
import PortalSelect from '@/pages/PortalSelect';

// Admin System Imports
import AdminLayout from '@/admin/layouts/AdminLayout';
import AdminDashboard from '@/admin/pages/AdminDashboard';
import ManageDoctors from '@/admin/pages/ManageDoctors';
import ManagePatients from '@/admin/pages/ManagePatients';
import ClinicQueue from '@/admin/pages/ClinicQueue';
import BillingOverview from '@/admin/pages/BillingOverview';
import SystemSettings from '@/admin/pages/SystemSettings';

// Doctor System Imports
import DoctorLayout from '@/doctor/layouts/DoctorLayout';
import DoctorDashboard from '@/doctor/pages/DoctorDashboard';
import DoctorSchedule from '@/doctor/pages/DoctorSchedule';
import DoctorQueue from '@/doctor/pages/DoctorQueue';
import PrescriptionWriter from '@/doctor/pages/PrescriptionWriter';
import ReportGenerator from '@/doctor/pages/ReportGenerator';

// Patient System Imports
import PatientLayout from '@/patient/layouts/PatientLayout';
import PatientDashboard from '@/patient/pages/PatientDashboard';
import BookAppointment from '@/patient/pages/BookAppointment';
import PatientAppointments from '@/patient/pages/PatientAppointments';
import PatientPrescriptions from '@/patient/pages/PatientPrescriptions';
import PatientReports from '@/patient/pages/PatientReports';
import PatientInvoices from '@/patient/pages/PatientInvoices';

export const router = createBrowserRouter([
  // Default Entry Route -> CareSync Official Home Page
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },

  // Portal Direct Selector
  {
    path: '/portal',
    element: <PortalSelect />,
  },

  // 1. ADMIN SYSTEM ROUTES
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: 'dashboard', element: <AdminDashboard /> },
      { path: 'doctors', element: <ManageDoctors /> },
      { path: 'patients', element: <ManagePatients /> },
      { path: 'queue', element: <ClinicQueue /> },
      { path: 'billing', element: <BillingOverview /> },
      { path: 'settings', element: <SystemSettings /> },
    ],
  },

  // 2. DOCTOR SYSTEM ROUTES
  {
    path: '/doctor',
    element: <DoctorLayout />,
    children: [
      { index: true, element: <Navigate to="/doctor/dashboard" replace /> },
      { path: 'dashboard', element: <DoctorDashboard /> },
      { path: 'schedule', element: <DoctorSchedule /> },
      { path: 'queue', element: <DoctorQueue /> },
      { path: 'prescriptions', element: <PrescriptionWriter /> },
      { path: 'reports', element: <ReportGenerator /> },
    ],
  },

  // 3. PATIENT SYSTEM ROUTES
  {
    path: '/patient',
    element: <PatientLayout />,
    children: [
      { index: true, element: <Navigate to="/patient/dashboard" replace /> },
      { path: 'dashboard', element: <PatientDashboard /> },
      { path: 'book', element: <BookAppointment /> },
      { path: 'appointments', element: <PatientAppointments /> },
      { path: 'prescriptions', element: <PatientPrescriptions /> },
      { path: 'reports', element: <PatientReports /> },
      { path: 'invoices', element: <PatientInvoices /> },
    ],
  },

  // Catch-all Redirect to Login Page
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);
