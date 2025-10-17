import React, { useRef } from 'react';
import Typewriter from './Typewriter';
import Varun_web from '../assets/Varun_web_dev_resume.pdf';
import LaserFlow from './LaserFlow';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Hero = () => {
  const revealImgRef = useRef(null);

  return (
    <section 
      id="hero"
      className="min-h-screen relative overflow-hidden"
   
    >
      {/* LaserFlow Background */}
      <div className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
        <LaserFlow
          horizontalBeamOffset={0.1}
          verticalBeamOffset={0.3}
          color="#FF79C6"
          fogIntensity={0.45}
          wispIntensity={5.0}
          verticalSizing={0.5}
          horizontalSizing={0.5}
          flowSpeed={0.35}
          wispSpeed={15.0}
        />
      </div>

      {/* Social Links - Fixed Left Side */}
      <div className="hidden md:flex flex-col items-center gap-6 fixed top-1/2 left-6 lg:left-10 transform -translate-y-1/2 z-20">
        <a 
          href="https://github.com/VarunS27" 
          className="text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:scale-125" 
          target='_blank'
          rel="noreferrer"
        >
          <i className="fab fa-github fa-2x"></i>
        </a>
        <a 
          href="https://www.linkedin.com/in/varun-shah27/" 
          className="text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:scale-125" 
          target='_blank'
          rel="noreferrer"
        >
          <i className="fab fa-linkedin fa-2x"></i>
        </a>
        <a 
          href="https://www.instagram.com/varun_shah27/" 
          className="text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:scale-125" 
          target='_blank'
          rel="noreferrer"
        >
          <i className="fab fa-instagram fa-2x"></i>
        </a>
        <div className="w-px h-20 bg-gradient-to-b from-purple-500/50 to-transparent" />
      </div>

      {/* Main Content Box - Positioned at laser end */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-60">
        <div 
          className="w-full max-w-5xl backdrop-blur-md rounded-3xl p-10 md:p-16 lg:p-20 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]"
          style={{
            backgroundColor: 'rgba(6, 0, 16, 0.6)',
            border: '2px solid #FF79C6',
            boxShadow: '0 0 80px rgba(255, 121, 198, 0.4), inset 0 0 80px rgba(255, 121, 198, 0.1)'
          }}
        >
          {/* Animated Corner Glow */}
          <div className="absolute -top-2 -left-2 w-24 h-24 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          {/* Content */}
          <div className="relative z-10 text-center space-y-8">
            {/* Name */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-tight">
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Varun Shah
              </span>
            </h1>

            {/* Typewriter Effect */}
            <div className="text-2xl sm:text-3xl md:text-4xl text-gray-300 min-h-[3rem] flex items-center justify-center">
              <Typewriter
                texts={[
                  '💻 Full Stack Web Developer',
                  '⚛️ React Enthusiast',
                  '🌟 Open Source Contributor',
                  '🚀 Building Amazing Things!'
                ]}
                speed={80}
                delay={1500}
              />
            </div>

            {/* About Me - 3 Lines */}
            <div className="max-w-3xl mx-auto space-y-2 text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
              <p className="animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                <span className="text-purple-400 font-semibold">3+ years</span> of experience crafting innovative web solutions.
              </p>
              <p className="animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                Specialized in <span className="text-pink-400 font-semibold">Full-Stack Development</span> with React, Node.js, and modern technologies.
              </p>
              <p className="animate-fadeIn" style={{ animationDelay: '0.6s' }}>
                Passionate about creating seamless user experiences and scalable applications.
              </p>
            </div>

            {/* Download CV Button */}
            <div className="pt-8 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
              <a
                href={Varun_web}
                download
                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/50 hover:scale-110"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <i className="fas fa-download text-xl"></i>
                  Download CV
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Animated border */}
                <div className="absolute inset-0 rounded-full">
                  <div className="absolute inset-0 rounded-full animate-spin-slow bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDuration: '3s' }} />
                </div>
              </a>
            </div>

            {/* Additional Actions */}
            <div className="flex flex-wrap gap-4 justify-center pt-6 animate-fadeIn" style={{ animationDelay: '1s' }}>
              <a
                href="#contact"
                className="px-6 py-3 border-2 border-purple-400 text-purple-400 font-semibold rounded-full hover:bg-purple-400/10 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <i className="fas fa-envelope"></i>
                Contact Me
              </a>
              <a
                href="#projects"
                className="px-6 py-3 border-2 border-pink-400 text-pink-400 font-semibold rounded-full hover:bg-pink-400/10 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <i className="fas fa-briefcase"></i>
                View Projects
              </a>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-purple-400/50 rounded-tl-2xl" />
          <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-pink-400/50 rounded-br-2xl" />
        </div>
      </div>

      {/* Email Vertical Text - Right Side */}
      <div className="hidden md:block fixed bottom-1/2 right-6 lg:right-10 transform translate-y-1/2 rotate-90 z-20">
        <a 
          href='mailto:varun27@somaiya.edu' 
          className="flex items-center gap-3 text-gray-400 hover:text-purple-400 transition-all duration-300 text-sm font-medium group"
        >
          <i className="fas fa-envelope transform group-hover:scale-125 transition-transform duration-300"></i>
          <span>varun27@somaiya.edu</span>
          <div className="w-20 h-px bg-gradient-to-r from-purple-500/50 to-transparent" />
        </a>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <a href="#about" className="flex flex-col items-center gap-2 text-purple-400 hover:text-pink-400 transition-colors duration-300">
          <span className="text-sm font-medium">Scroll Down</span>
          <i className="fas fa-chevron-down"></i>
        </a>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-gradient {
          animation: gradient 3s ease infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
