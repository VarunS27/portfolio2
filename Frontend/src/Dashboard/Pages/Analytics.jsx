import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Home } from 'lucide-react';
import axios from 'axios';

const Analytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE_URL = import.meta.env.VITE_API_URL || 'https://varun-27-api.onrender.com/api';

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/analytics`);
        setData(response.data); // Should be an array of data points
        setLoading(false);
      } catch (error) {
        console.error('Error fetching analytics:', error);
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Home /> Visits Analytics
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="_id" /> {/* Assuming _id is the date */}
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="daily" stroke="#8884d8" />
          <Line type="monotone" dataKey="monthly" stroke="#82ca9d" />
          <Line type="monotone" dataKey="yearly" stroke="#ffc658" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Analytics;
