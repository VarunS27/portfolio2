import React from 'react';
import VarunImg from '../assets/insta.gif'; // Update the path according to your folder structure
import Typewriter from './Typewriter';
import Varun_web from '../assets/Varun_web_dev_resume.pdf';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col md:flex-row justify-between items-center px-6 md:px-20 py-12 relative bg-white dark:bg-gray-900 transition-all duration-500 bg-theme text-theme cursor-none mt-10" >

      {/* Social Links - Fixed for Desktop */}
      <div className="hidden md:flex flex-col items-center gap-4 fixed top-1/2 left-4 lg:left-8 transform -translate-y-1/2 z-10">
        <a href="https://github.com/VarunS27" className="text-gray-600 hover:text-red-500 dark:text-gray-400 dark:hover:text-yellow-500 transition-colors" target='__blank'>
          <i className="fab fa-github fa-lg"></i>
        </a>
        <a href="https://www.linkedin.com/in/varun-shah27/" className="text-gray-600 hover:text-red-500 dark:text-gray-400 dark:hover:text-yellow-500 transition-colors" target='__blank'>
          <i className="fab fa-linkedin fa-lg"></i>
        </a>
        <a href="https://www.instagram.com/varun_shah27/" className="text-gray-600 hover:text-red-500 dark:text-gray-400 dark:hover:text-yellow-500 transition-colors" target='__blank'>
          <i className="fab fa-instagram fa-lg"></i>
        </a>
      </div>

      {/* Left Side: Text Content */}
      <div className="flex-1 w-full md:w-1/2 z-10 text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight text-theme">
          Hey! Good Day <br /> Varun Shah 
        </h1>

        {/* Typewriter effect */}
        <div className="mt-4">
          <Typewriter
            texts={[
              'A Full Stack Web Developer',
              'A React Enthusiast',
              'An Open Source Contributor',
              'Let\'s Build Together!'
            ]}
            speed={80}
            delay={1000}
          />
        </div>

        <p className="mt-6 text-gray-600 dark:text-gray-300 max-w-lg mx-auto md:mx-0 text-sm sm:text-base text-theme">
          I’m a skilled web developer with over 3 years of experience in the IT industry. I create full-stack web applications that cater to the needs of diverse clients. Let's build something amazing together!
        </p>

        <div className="mt-8 flex justify-center md:justify-start">
          <a
            href={Varun_web}
            download
            className="px-6 py-3 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-md transition-all text-sm sm:text-base"
          >
            Curriculum Vitae CV
          </a>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="flex-1 w-full md:w-1/2 relative z-0 flex justify-center items-center mt-12 md:mt-0 mb-40">
        {/* Optional Circle Background */}
        {/* <div className="w-60 h-60 sm:w-80 sm:h-80 md:w-[500px] md:h-[500px] bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full filter blur-sm opacity-90 absolute"></div> */}

        {/* Image */}
        <img
          src={VarunImg}
          alt="Varun Shah"
          className="relative w-48 sm:w-64 md:w-80 lg:w-96 object-contain"
        />
      </div>

      {/* Email Text Vertical - Desktop Only */}
      <div className="hidden md:block fixed bottom-24 right-0 transform -translate-y-1/2 rotate-90 z-10 text-sm text-gray-500 dark:text-gray-300">
        <a href='mailto:varun27@somaiya.edu'>varun27@somaiya.edu</a>
      </div>

    </section>
  );
};

export default Hero;
