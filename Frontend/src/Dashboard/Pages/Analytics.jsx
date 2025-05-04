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
  ResponsiveContainer,
} from 'recharts';
import { Home, BarChart2, Mail, Menu, Download } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Analytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedView, setSelectedView] = useState('all');

  const BASE_URL = 'https://varun-27-api.onrender.com/api/analytics';

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(BASE_URL);
        const formatted = response.data.map((item) => ({
          ...item,
          date: new Date(item.date).toLocaleDateString(),
        }));
        setData(formatted);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching analytics:', error);
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const exportToCSV = () => {
    const csv = [
      ['Date', 'Daily Visits', 'Monthly Visits', 'Yearly Visits'],
      ...data.map((row) => [
        row.date,
        row.dailyVisits,
        row.monthlyVisits,
        row.yearlyVisits,
      ]),
    ]
      .map((e) => e.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'analytics.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 to-white flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
        <div className="text-2xl font-bold text-indigo-600">Dashboard</div>
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/dashboard" className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 transition">
            <Home className="w-5 h-5" /> Home
          </Link>
          <Link to="/dashboard/analytics" className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 transition">
            <BarChart2 className="w-5 h-5" /> Analytics
          </Link>
          <Link to="/dashboard/messages" className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 transition">
            <Mail className="w-5 h-5" /> Messages
          </Link>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-700 hover:text-indigo-600 transition">
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {menuOpen && (
        <div className="bg-white shadow-md md:hidden px-6 py-4 space-y-4">
          <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition">
            <Home className="w-5 h-5" /> Home
          </Link>
          <Link to="/dashboard/analytics" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition">
            <BarChart2 className="w-5 h-5" /> Analytics
          </Link>
          <Link to="/dashboard/messages" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition">
            <Mail className="w-5 h-5" /> Messages
          </Link>
        </div>
      )}

      <div className="flex-grow container mx-auto p-6">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2"
        >
          <BarChart2 className="w-8 h-8 text-indigo-600" /> Visits Analytics
        </motion.h2>

        <div className="flex flex-wrap gap-4 mb-4">
          <button
            onClick={() => setSelectedView('all')}
            className={`px-4 py-2 rounded-full text-sm ${
              selectedView === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedView('daily')}
            className={`px-4 py-2 rounded-full text-sm ${
              selectedView === 'daily' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Daily
          </button>
          <button
            onClick={() => setSelectedView('monthly')}
            className={`px-4 py-2 rounded-full text-sm ${
              selectedView === 'monthly' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setSelectedView('yearly')}
            className={`px-4 py-2 rounded-full text-sm ${
              selectedView === 'yearly' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Yearly
          </button>

          <button
            onClick={exportToCSV}
            className="ml-auto flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm hover:bg-green-600 transition"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
            <div className="h-96 bg-gray-200 rounded-xl"></div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-md p-6">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                {(selectedView === 'all' || selectedView === 'daily') && (
                  <Line type="monotone" dataKey="dailyVisits" stroke="#6366F1" strokeWidth={2} />
                )}
                {(selectedView === 'all' || selectedView === 'monthly') && (
                  <Line type="monotone" dataKey="monthlyVisits" stroke="#10B981" strokeWidth={2} />
                )}
                {(selectedView === 'all' || selectedView === 'yearly') && (
                  <Line type="monotone" dataKey="yearlyVisits" stroke="#F59E0B" strokeWidth={2} />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;
