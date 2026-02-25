import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import AdminLayout from './components/AdminLayout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Certifications from './pages/Certifications'
import AddCertification from './pages/AddCertification'
import DeleteCertifications from './pages/DeleteCertifications'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import ManageCertifications from './pages/ManageCertifications'
import UsersManagement from './pages/UsersManagement'
import ExpiryTracking from './pages/ExpiryTracking'
import RenewalRequests from './pages/RenewalRequests'
import AdminProfile from './pages/AdminProfile'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/add-certification" element={<AddCertification />} />
        <Route path="/delete-certifications" element={<DeleteCertifications />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
      <Route element={<AdminLayout />}>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-certifications" element={<ManageCertifications />} />
        <Route path="/admin-users" element={<UsersManagement />} />
        <Route path="/admin-expiry" element={<ExpiryTracking />} />
        <Route path="/admin-renewals" element={<RenewalRequests />} />
        <Route path="/admin-profile" element={<AdminProfile />} />
      </Route>
    </Routes>
  )
}

export default App
