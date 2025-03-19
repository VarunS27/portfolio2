import React from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import Projects from './Components/Projects';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import Experience from './components/Experience';
import CustomCursor from './Components/CustomCursor';
import Skills from './Components/Skills';
import { ThemeProvider } from './Context/ThemeContext';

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
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
