import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: "Agency Website",
    desc: "A Modern Introductory Website for Vitrag Estates Agency, the biggest real estate agency in Mira - Bhayandar.",
    link: "https://vitragestatesagency.in/"
  },
  {
    id: 2,
    title: "Landing Page",
    desc: "Made this landing page for a startup named PatilKaki to get an internship there.",
    link: "https://patil-landing.netlify.app/"
  },
  {
    id: 3,
    title: "Car Price Prediction Website",
    desc: "A car price prediction website that predicts prices from first to third owner.",
    link: "https://car-price-prediction-ez6t.onrender.com//"
  },
  {
    id: 4,
    title: "Resi-Guide",
    desc: "A Premium Website Beautifully crafted for Real Estate Agents.",
    link: "https://resi-guide.netlify.app/"
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-theme text-theme relative w-full min-h-screen bg-gray-950 py-20 px-6 flex items-center justify-center cursor-none"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl w-full cursor-none"
      >
        <h2 className="text-4xl font-bold text-white mb-12 text-center cursor-none text-theme">
          Projects
        </h2>

        <div className="grid gap-10 md:grid-cols-2 cursor-none">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-900 p-6 rounded-xl shadow-xl transition-transform transform group hover:-translate-y-1 hover:shadow-indigo-400/20 cursor-none bg-theme text-theme duration-500" 
            >
              <h3 className="text-2xl font-semibold text-white mb-3 cursor-none text-theme">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-4 cursor-none">{project.desc}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 font-medium hover:text-indigo-500 transition cursor-none"
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
