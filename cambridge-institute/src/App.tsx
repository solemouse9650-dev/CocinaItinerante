import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Trust from './sections/Trust';
import Courses from './sections/Courses';
import Certifications from './sections/Certifications';
import TeachingMethod from './sections/TeachingMethod';
import HowItWorks from './sections/HowItWorks';
import Testimonials from './sections/Testimonials';
import AboutUs from './sections/AboutUs';
import RegistrationForm from './sections/RegistrationForm';
import LevelTest from './sections/LevelTest';
import ScheduleClass from './sections/ScheduleClass';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboardReal';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; role?: string }> = ({ children, role }) => {
  const { isAuthenticated, user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cambridge-blue"></div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (role && user?.role !== role) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

// Dashboard Router Component
const DashboardRouter = () => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" replace />;
  
  switch (user.role) {
    case 'student':
      return <StudentDashboard />;
    case 'teacher':
      return <TeacherDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen">
          <Routes>
            {/* Landing Page Route */}
            <Route path="/" element={
              <>
                <Navbar />
                <Hero />
                <Trust />
                <Courses />
                <Certifications />
                <TeachingMethod />
                <HowItWorks />
                <Testimonials />
                <AboutUs />
                <LevelTest />
                <ScheduleClass />
                <RegistrationForm />
                <WhatsAppButton />
                <Footer />
              </>
            } />
            
            {/* Authentication Routes */}
            <Route path="/login" element={<Login />} />
            
            {/* Dashboard Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardRouter />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/student" element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/teacher" element={
              <ProtectedRoute role="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin" element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            {/* Fallback Route */}
            <Route path="*" element={
              <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center bg-gray-50">
                  <div className="text-center">
                    <h1 className="text-4xl font-cambridge font-bold text-cambridge-blue mb-4">
                      Página No Encontrada
                    </h1>
                    <p className="text-gray-600 mb-8">
                      La página que buscas no existe o fue movida.
                    </p>
                    <a href="/" className="btn-primary">
                      Volver al Inicio
                    </a>
                  </div>
                </div>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
