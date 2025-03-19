import React from 'react';
import { motion } from 'framer-motion';
import myPhoto from '../assets/var.png';

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-gray-950 py-8 px-4 flex justify-center items-center cursor-none bg-theme text-theme transition-colors duration-500"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full max-w-[90%] md:max-w-6xl flex flex-col-reverse md:flex-row items-center md:items-start gap-8"
      >
        {/* Left side - Text content */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-theme">
            About Me
          </h2>

          <p className="text-sm md:text-lg text-gray-400 leading-relaxed mb-6">
            I'm <span className="text-indigo-400 font-medium">Varun</span>, a passionate web developer
            who loves crafting sleek and modern web experiences. I specialize in building responsive websites
            using <span className="text-indigo-400 font-medium">React</span> and <span className="text-indigo-400 font-medium">Tailwind CSS</span>. Whether it's a landing page or a full-stack web app,
            my focus is on delivering fast, accessible, and engaging user experiences.
          </p>

          <div className="flex justify-center md:justify-start">
            <a
              href="#contact"
              className="inline-block bg-indigo-500 text-white px-4 py-2 rounded-full font-medium hover:bg-indigo-600 transition text-sm md:text-base"
            >
              Let's Connect
            </a>
          </div>
        </div>

        {/* Right side - Profile Image */}
        <div className="flex justify-center md:justify-end flex-1">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-3xl overflow-hidden shadow-lg border-4 border-indigo-500">
            <img
              src={myPhoto}
              alt="Varun"
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
