import React from 'react';
import { useTheme } from '../Context/ThemeContext';
import { Sun, Moon, Sparkles } from 'lucide-react'; // Optional: Lucide icons


const Navbar = () => {
  const { toggleTheme, theme } = useTheme();

  const menuLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  // Icon for theme button based on the current theme
  const renderIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun size={18} />;
      case 'dark':
        return <Moon size={18} />;
      case 'elegant':
        return <Sparkles size={18} />;
      default:
        return <Sun size={18} />;
    }
  };

  // Function to cycle through themes
  const handleThemeToggle = () => {
    const themes = ['light', 'dark', 'elegant'];
    const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
    toggleTheme(themes[nextIndex]);
  };

  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 md:px-14 py-4 bg-theme backdrop-blur-md shadow-md z-50 transition-colors duration-500 cursor-none">
      {/* Logo */}
      <div className="text-2xl font-bold text-theme">Varun.</div>

      {/* Menu Links */}
      <ul className="hidden md:flex gap-10 text-theme font-medium">
        {menuLinks.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              className="relative group text-theme transition-all duration-300"
            >
              {link.name}
              <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-theme transition-all group-hover:w-full"></span>
            </a>
          </li>
        ))}
      </ul>

      {/* Theme Toggle Button */}
      <button
        onClick={handleThemeToggle}
        className="p-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition-all duration-300 flex items-center justify-center shadow-md"
        title="Switch Theme"
      >
        {renderIcon()}
      </button>
    </nav>
  );
};

export default Navbar;
