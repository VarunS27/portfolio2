import React from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import Projects from './Components/Projects';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import Experience from './Components/Experience';
import CustomCursor from './Components/CustomCursor';
import Skills from './Components/Skills';
import LiquidEther from './Components/LiquidEther';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Dashboard and Auth Pages
import Login from './Dashboard/Pages/Login';
import DashboardRoutes from './Dashboard/DashboardRoutes';
import PrivateRoute from './Dashboard/Auth/PrivateRoute';
import { AuthProvider } from '../src/Context/AuthContext';

// Shared LiquidEther Background Component
const LiquidBackground = () => (
  <div className="fixed inset-0 w-full h-full" style={{ zIndex: 0 }}>
    <LiquidEther
      colors={['#5227FF', '#FF9FFC', '#B19EEF']}
      mouseForce={20}
      cursorSize={100}
      isViscous={false}
      viscous={30}
      iterationsViscous={32}
      iterationsPoisson={32}
      dt={0.014}
      BFECC={true}
      resolution={0.5}
      isBounce={false}
      autoDemo={true}
      autoSpeed={0.5}
      autoIntensity={2.2}
      takeoverDuration={0.25}
      autoResumeDelay={1000}
      autoRampDuration={0.6}
    />
  </div>
);

// AppContent renders your main portfolio site
const AppContent = () => {
  return (
    <div className="font-sans scroll-smooth min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <LiquidBackground />
      
      {/* Content with higher z-index */}
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <CustomCursor />
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

// Login Page with Background
const LoginWithBackground = () => {
  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      <LiquidBackground />
      <div className="relative" style={{ zIndex: 1 }}>
        <Login />
      </div>
    </div>
  );
};

// Dashboard with Background
const DashboardWithBackground = () => {
  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      <LiquidBackground />
      <div className="relative" style={{ zIndex: 1 }}>
        <DashboardRoutes />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Website */}
          <Route path="/" element={<AppContent />} />

          {/* Login Page with Background */}
          <Route path="/login" element={<LoginWithBackground />} />

          {/* Protected Dashboard Routes with Background */}
          <Route
            path="/dashboard/*"
            element={
              <PrivateRoute>
                <DashboardWithBackground />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
