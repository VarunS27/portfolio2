import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma, FaNode, FaBootstrap, FaPhp } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiMysql, SiFirebase, SiPostgresql } from 'react-icons/si';

const themes = {
  light: {
    bg: 'bg-gray-100',
    text: 'text-gray-800',
    cardBg: 'bg-white',
    cardText: 'text-gray-900',
  },
  dark: {
    bg: 'bg-gray-900',
    text: 'text-gray-100',
    cardBg: 'bg-gray-800',
    cardText: 'text-white',
  },
  elegant: {
    bg: 'bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900',
    text: 'text-gray-100',
    cardBg: 'bg-white bg-opacity-10 backdrop-blur-md',
    cardText: 'text-white',
  },
};

const Skills = ({ theme = 'light' }) => {
  const { bg, text, cardBg, cardText } = themes[theme];

  return (
    <section id="skills" className={`cursor-none py-20 px-5 transition-all duration-500 ease-in-out ${bg} ${text} bg-theme text-theme transition-colors duration-500`}>
      
      {/* Heading */}
      <motion.h2
        className="text-4xl font-bold mb-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Skills
      </motion.h2>

      <motion.p
        className="text-center mb-12 text-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        Explore my expertise in different technologies and tools.
      </motion.p>

      {/* Skills Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { Icon: FaHtml5, label: 'HTML5', color: 'text-orange-500' },
          { Icon: FaCss3Alt, label: 'CSS3', color: 'text-blue-500' },
          { Icon: FaJs, label: 'JavaScript', color: 'text-yellow-400' },
          { Icon: FaReact, label: 'ReactJS', color: 'text-cyan-500' },     
          { Icon: FaNode, label: 'Node', color: 'text-green-500' },     
          { Icon: SiMysql, label: 'MySQL', color: 'text-blue-600' },
          { Icon: FaPhp, label: 'PHP', color: 'text-purple-600' },
          { Icon: SiPostgresql, label: 'Postgre SQL', color: 'text-purple-600' },
          { Icon: SiTailwindcss, label: 'TailwindCSS', color: 'text-teal-400' },
          { Icon: FaBootstrap, label: 'Bootstrap', color: 'text-purple-400' },
          { Icon: FaGitAlt, label: 'Git', color: 'text-orange-600' },
          { Icon: FaGithub, label: 'GitHub', color: 'text-gray-700' },
          { Icon: SiFirebase, label: 'Firebase', color: 'text-yellow-500' },
          { Icon: FaFigma, label: 'Figma', color: 'text-purple-500' },
        ].map(({ Icon, label, color }, index) => (
          <motion.div
            key={label}
            className={`flex flex-col items-center text-center p-6 rounded-xl shadow-xl hover:scale-105 transition cursor-pointer ${cardBg} ${cardText}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Icon size={40} className={`${color} mb-4`} />
            <h3 className="text-lg font-semibold">{label}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
