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
import { ThemeProvider } from './Context/ThemeContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Dashboard and Auth Pages
import Login from './Dashboard/Pages/Login';
import DashboardRoutes from './Dashboard/DashboardRoutes';
import PrivateRoute from './Dashboard/Auth/PrivateRoute'; // ← probably wrong, but we’ll fix later!
import { AuthProvider } from '../src/Context/AuthContext';

// AppContent renders your main portfolio site
const AppContent = () => {
  return (
    <div className="font-sans scroll-smooth min-h-screen transition-all duration-500 bg-theme text-theme">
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
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
      <Router>
        <Routes>
          {/* Public Website */}
          <Route path="/" element={<AppContent />} />

          {/* Login Page */}
          <Route path="/login" element={<Login />} />

          {/* Protected Dashboard Routes */}
          <Route
            path="/dashboard/*"
            element={
              <PrivateRoute>
                <DashboardRoutes />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
