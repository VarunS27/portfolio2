import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, BarChart2, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const cards = [
    {
      title: 'Dashboard Home',
      description: 'Overview of your dashboard content and stats.',
      icon: <LayoutDashboard className="w-8 h-8 text-indigo-600 mb-4" />,
      link: '/dashboard',
    },
    {
      title: 'Analytics',
      description: 'View daily, monthly, and yearly visit charts.',
      icon: <BarChart2 className="w-8 h-8 text-green-600 mb-4" />,
      link: '/dashboard/analytics',
    },
    {
      title: 'Messages',
      description: 'Check all user inquiries and manage messages.',
      icon: <Mail className="w-8 h-8 text-red-500 mb-4" />,
      link: '/dashboard/messages',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 to-white p-8 flex items-center justify-center">
      <div className="max-w-5xl w-full">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold text-gray-800 mb-10 text-center"
        >
          Welcome to Your Dashboard
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Link
                to={card.link}
                className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl border border-gray-100 hover:border-indigo-200 transform hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
              >
                {card.icon}
                <h2 className="text-xl font-semibold text-gray-700 mb-2">{card.title}</h2>
                <p className="text-gray-500 text-sm">{card.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
