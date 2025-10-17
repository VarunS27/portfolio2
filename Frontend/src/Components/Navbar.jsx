import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [animationStage, setAnimationStage] = useState('hidden'); // hidden, falling, bouncing, rolling, expanded

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Animation sequence with realistic timing
    const sequence = [
      { stage: 'falling', delay: 1000 },
      { stage: 'bouncing', delay: 1500 },
      { stage: 'rolling', delay: 2200 },
      { stage: 'expanded', delay: 2800 }
    ];

    const timers = sequence.map(({ stage, delay }) =>
      setTimeout(() => setAnimationStage(stage), delay)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  const navLinks = [
    { to: 'hero', label: 'Home' },
    { to: 'about', label: 'About' },
    { to: 'projects', label: 'Projects' },
    { to: 'experience', label: 'Experience' },
    { to: 'skills', label: 'Skills' },
    { to: 'contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Animated Ball */}
      {(animationStage === 'falling' || animationStage === 'bouncing' || animationStage === 'rolling') && (
        <div
          className={`fixed z-[60] ${
            animationStage === 'falling' ? 'animate-ballDrop' :
            animationStage === 'bouncing' ? 'animate-ballBounce' :
            'animate-ballRoll'
          }`}
          style={{
            top: animationStage === 'falling' ? '-100px' : '24px',
            left: animationStage === 'rolling' ? '50%' : '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <div className={`bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-lg shadow-purple-500/50 ${
            animationStage === 'rolling' ? 'w-14 h-14 animate-morphToPill' : 'w-12 h-12'
          }`}>
            {/* Shine effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/40 to-transparent opacity-60" />
          </div>
        </div>
      )}

      {/* Pill-shaped Navbar */}
      <nav
        className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-700 ${
          animationStage === 'expanded' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
        }`}
      >
        <div
          className={`backdrop-blur-md bg-gray-900/80 rounded-full px-8 py-3 shadow-xl shadow-purple-500/20 border border-purple-500/30 transition-all duration-300 ${
            scrolled ? 'bg-gray-900/95 shadow-purple-500/40' : ''
          }`}
        >
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                smooth={true}
                duration={500}
                spy={true}
                offset={-100}
                className="relative text-gray-300 hover:text-white px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 hover:bg-purple-500/20 group"
                activeClass="text-white bg-purple-500/30"
                style={{
                  animation: animationStage === 'expanded' ? `slideIn 0.3s ease-out ${index * 0.1}s both` : 'none'
                }}
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-full text-gray-300 hover:text-white hover:bg-purple-500/20 focus:outline-none transition-all duration-300"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 backdrop-blur-md bg-gray-900/95 rounded-3xl shadow-xl shadow-purple-500/20 border border-purple-500/30 overflow-hidden animate-slideDown">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  offset={-100}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-white px-4 py-3 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 hover:bg-purple-500/20"
                  activeClass="text-white bg-purple-500/30"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      <style jsx>{`
        @keyframes ballDrop {
          0% {
            top: -100px;
            transform: translateX(-50%) scale(1);
          }
          60% {
            top: 80px;
            transform: translateX(-50%) scale(1, 0.9);
          }
          70% {
            top: 60px;
            transform: translateX(-50%) scale(1.1, 0.95);
          }
          80% {
            top: 80px;
            transform: translateX(-50%) scale(0.95, 1.05);
          }
          90% {
            top: 70px;
            transform: translateX(-50%) scale(1.02, 0.98);
          }
          100% {
            top: 80px;
            transform: translateX(-50%) scale(1);
          }
        }

        @keyframes ballBounce {
          0% {
            top: 80px;
            transform: translateX(-50%) scale(1);
          }
          15% {
            top: 40px;
            transform: translateX(-50%) scale(0.95, 1.05);
          }
          30% {
            top: 80px;
            transform: translateX(-50%) scale(1.05, 0.95);
          }
          45% {
            top: 55px;
            transform: translateX(-50%) scale(0.98, 1.02);
          }
          60% {
            top: 80px;
            transform: translateX(-50%) scale(1.02, 0.98);
          }
          75% {
            top: 68px;
            transform: translateX(-50%) scale(0.99, 1.01);
          }
          100% {
            top: 80px;
            transform: translateX(-50%) scale(1);
          }
        }

        @keyframes ballRoll {
          0% {
            top: 80px;
            left: 50%;
            transform: translateX(-50%) rotate(0deg);
          }
          100% {
            top: 24px;
            left: 50%;
            transform: translateX(-50%) rotate(360deg);
          }
        }

        @keyframes morphToPill {
          0% {
            border-radius: 50%;
            width: 3.5rem;
            height: 3.5rem;
          }
          100% {
            border-radius: 9999px;
            width: 8rem;
            height: 3rem;
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px) translateX(-50%);
          }
          to {
            opacity: 1;
            transform: translateY(0) translateX(-50%);
          }
        }

        .animate-ballDrop {
          animation: ballDrop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-ballBounce {
          animation: ballBounce 1.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-ballRoll {
          animation: ballRoll 0.6s cubic-bezier(0.42, 0, 0.58, 1) forwards;
        }

        .animate-morphToPill {
          animation: morphToPill 0.6s cubic-bezier(0.42, 0, 0.58, 1) forwards;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Navbar;
