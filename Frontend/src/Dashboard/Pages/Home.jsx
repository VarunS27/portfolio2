import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Welcome to the Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Dashboard Home Card */}
          <Link
            to="/dashboard"
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all border border-gray-200"
          >
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Dashboard Home</h2>
            <p className="text-gray-500">Overview of your dashboard content and stats.</p>
          </Link>

          {/* Analytics Card */}
          <Link
            to="/dashboard/analytics"
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all border border-gray-200"
          >
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Analytics</h2>
            <p className="text-gray-500">View daily, monthly, and yearly visit charts.</p>
          </Link>

          {/* Messages Card */}
          <Link
            to="/dashboard/messages"
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all border border-gray-200"
          >
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Messages</h2>
            <p className="text-gray-500">Check all user inquiries and manage messages.</p>
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Home;
