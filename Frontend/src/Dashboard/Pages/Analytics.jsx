import { Home } from 'lucide-react';
import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts';

const data = [
  { date: '2025-03-01', daily: 50, monthly: 300, yearly: 3500 },
  { date: '2025-03-02', daily: 75, monthly: 400, yearly: 4000 },
  { date: '2025-03-03', daily: 100, monthly: 450, yearly: 4200 },
  // Add more sample data
];

const Analytics = () => {
    <Home />
  return (
  
     <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">Visits Analytics</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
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
