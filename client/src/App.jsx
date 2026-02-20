import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './components/Layout'
import PrivateRoute from './components/PrivateRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ReportDamage from './pages/ReportDamage'
import MyApplications from './pages/MyApplications'
import ApplicationDetails from './pages/ApplicationDetails'

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/report" element={
          <PrivateRoute>
            <Layout>
              <ReportDamage />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/my-applications" element={
          <PrivateRoute>
            <Layout>
              <MyApplications />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/application/:id" element={
          <PrivateRoute>
            <Layout>
              <ApplicationDetails />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  )
}

export default App