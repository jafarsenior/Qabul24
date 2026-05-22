import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Toast from './components/ui/Toast';
import AdminLayout from './components/layout/AdminLayout';
import LandingLayout from './components/layout/LandingLayout';
import PatientLayout from './components/layout/PatientLayout';
import { AuthProvider, useAuth } from './context/AuthContext';
import RoleRoute from './routes/RoleRoute';
import LandingPage from './pages/landing/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminDoctors from './pages/admin/AdminDoctors';
import AdminDoctorForm from './pages/admin/AdminDoctorForm';
import AdminPatients from './pages/admin/AdminPatients';
import AdminAppointments from './pages/admin/AdminAppointments';
import AdminSchedule from './pages/admin/AdminSchedule';
import AdminMessages from './pages/admin/AdminMessages';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorAppointments from './pages/doctor/DoctorAppointments';
import DoctorPatients from './pages/doctor/DoctorPatients';
import DiagnosisForm from './pages/doctor/DiagnosisForm';
import PatientDashboard from './pages/patient/PatientDashboard';
import PatientDoctors from './pages/patient/PatientDoctors';
import BookAppointment from './pages/patient/BookAppointment';
import PatientAppointments from './pages/patient/PatientAppointments';
import PatientTicket from './pages/patient/PatientTicket';
import PatientDiagnoses from './pages/patient/PatientDiagnoses';

function HomeRedirect() {
  const { user } = useAuth();
  if (!user) return <LandingPage />;
  if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  if (user.role === 'doctor') return <Navigate to="/doctor/dashboard" replace />;
  return <Navigate to="/patient/dashboard" replace />;
}

export default function App() {
  return <AuthProvider>
    <BrowserRouter>
      <Toast />
      <Routes>
        <Route element={<LandingLayout />}><Route path="/" element={<HomeRedirect />} /></Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin" element={<RoleRoute role="admin"><AdminLayout /></RoleRoute>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="doctors/new" element={<AdminDoctorForm />} />
          <Route path="doctors/:id/edit" element={<AdminDoctorForm />} />
          <Route path="patients" element={<AdminPatients />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="schedule" element={<AdminSchedule />} />
        </Route>
        <Route path="/doctor" element={<RoleRoute role="doctor"><AdminLayout /></RoleRoute>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DoctorDashboard />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="appointments/:id/diagnose" element={<DiagnosisForm />} />
          <Route path="patients" element={<DoctorPatients />} />
        </Route>
        <Route path="/patient" element={<RoleRoute role="patient"><PatientLayout /></RoleRoute>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<PatientDashboard />} />
          <Route path="doctors" element={<PatientDoctors />} />
          <Route path="doctors/:id/book" element={<BookAppointment />} />
          <Route path="appointments" element={<PatientAppointments />} />
          <Route path="appointments/:id/ticket" element={<PatientTicket />} />
          <Route path="diagnoses" element={<PatientDiagnoses />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </AuthProvider>;
}
