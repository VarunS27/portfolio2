import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Analytics from './Pages/Analytics';
import MessagesTable from './Pages/MessagesTable';

const DashboardRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/messages" element={<MessagesTable />} />
    </Routes>
  );
};

export default DashboardRoutes;
