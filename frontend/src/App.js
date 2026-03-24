import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import PatientDashboard from './pages/patient/PatientDashboard';
import AdminDashboard from './pages/admin/adminDashboard';
import Home from './pages/Home/Home';
import '../src/assets/css/Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Doctor from './pages/doctors/Doctor';
import Appoinment from './pages/patient/Appoinment';
import ConfirmAppointmentDetail from './pages/patient/ConfirmAppointmentDetail';
import AppointmentSuccess from './pages/patient/AppointmentSuccess';
import AppointmentList from './pages/patient/AppointmentList';
import PatientProfile from './pages/patient/PatientProfile';
import DoctorDashboard from './pages/doctor-dashboard/doctorDashboard';

// function PrivateRoute({ children, roles }) {
//   const user = getUser();
//   const location = useLocation();

//   if (!user) {
//     return (
//       <Navigate
//         to="/login"
//         state={{ from: location }}
//         replace
//       />
//     );
//   }

//   if (roles && !roles.includes(user.role)) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/login" element={<Navigate to="/Login" replace />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/doctors" element={<Doctor />} />
        <Route path="/appointment" element={<Appoinment />} />
        <Route path="/confirm-appointment" element={<ConfirmAppointmentDetail />} />
        <Route path="/appointment-success" element={<AppointmentSuccess />} />
        <Route path="/patients" element={<PatientDashboard />} />
        <Route path="/patient-appointment" element={<AppointmentList />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/patient-profile" element={<PatientProfile />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />

        <Route path="/appointment/update/:id" element={<Appoinment />} />
        {/* <Route path="/admin" element={<PrivateRoute roles={["admin"]}><AdminDashboard /></PrivateRoute>} /> */}
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}