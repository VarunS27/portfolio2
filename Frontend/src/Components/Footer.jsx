import React from 'react';

const Footer = () => {
  return (
    <footer className="py-6 text-center text-gray-500 text-sm border-t cursor-none transition-colors duration-500">
      © {new Date().getFullYear()} Varun Shah. All rights reserved.
    </footer>
  );
};

export default Footer;
