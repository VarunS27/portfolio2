import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts';
import { Home, BarChart2, Mail, Menu } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Analytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const BASE_URL = import.meta.env.VITE_API_URL || 'https://varun-27-api.onrender.com/api';

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/analytics`);
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching analytics:', error);
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 to-white flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
        <div className="text-2xl font-bold text-indigo-600">Dashboard</div>
        <div className="hidden md:flex gap-6 items-center">
          <Link
            to="/dashboard"
            className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 transition"
          >
            <Home className="w-5 h-5" /> Home
          </Link>
          <Link
            to="/dashboard/analytics"
            className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 transition"
          >
            <BarChart2 className="w-5 h-5" /> Analytics
          </Link>
          <Link
            to="/dashboard/messages"
            className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 transition"
          >
            <Mail className="w-5 h-5" /> Messages
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700 hover:text-indigo-600 transition"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="bg-white shadow-md md:hidden px-6 py-4 space-y-4">
          <Link
            to="/dashboard"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
          >
            <Home className="w-5 h-5" /> Home
          </Link>
          <Link
            to="/dashboard/analytics"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
          >
            <BarChart2 className="w-5 h-5" /> Analytics
          </Link>
          <Link
            to="/dashboard/messages"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
          >
            <Mail className="w-5 h-5" /> Messages
          </Link>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-grow container mx-auto p-6">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2"
        >
          <BarChart2 className="w-8 h-8 text-indigo-600" /> Visits Analytics
        </motion.h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
            <div className="h-96 bg-gray-200 rounded-xl"></div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-md p-6">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="daily" stroke="#6366F1" strokeWidth={2} />
                <Line type="monotone" dataKey="monthly" stroke="#10B981" strokeWidth={2} />
                <Line type="monotone" dataKey="yearly" stroke="#F59E0B" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;
