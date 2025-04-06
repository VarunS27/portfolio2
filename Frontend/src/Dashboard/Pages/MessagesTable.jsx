import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Trash2, Loader2, Home, Mail, BarChart2, Menu } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Reusable components
const TableHeader = ({ children }) => (
  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">{children}</th>
);

const TableData = ({ children }) => (
  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{children}</td>
);

const MenuLink = ({ to, label, icon, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
        isActive
          ? 'bg-indigo-100 text-indigo-700 font-medium'
          : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-700'
      }`
    }
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

const MessagesTable = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const BASE_URL =
    import.meta.env.VITE_API_URL || 'https://varun-27-api.onrender.com/api/contact/contact';

  // Fetch messages
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(BASE_URL);
        const data = res?.data;

        if (Array.isArray(data)) {
          setMessages(data);
        } else {
          toast.error('Unexpected response format from API.');
          console.error('Expected array, got:', data);
        }
      } catch (err) {
        console.error('Error fetching messages:', err);
        toast.error('Failed to load messages.');
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  // Delete handler
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this message?');
    if (!confirmDelete) return;

    setDeletingId(id);

    try {
      const res = await axios.delete(`${BASE_URL}/${id}`);
      if (res.status === 200) {
        setMessages((prev) => prev.filter((msg) => msg._id !== id));
        toast.success('Message deleted!');
      } else {
        toast.error('Delete failed. Try again.');
      }
    } catch (err) {
      console.error('Error deleting message:', err);
      toast.error('Failed to delete message.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Navbar */}
        <nav className="bg-white border-b shadow-sm sticky top-0 z-50 flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-indigo-600">Dashboard</h1>
          <div className="hidden md:flex gap-6">
            <MenuLink to="/dashboard" label="Home" icon={<Home size={20} />} />
            <MenuLink to="/dashboard/analytics" label="Analytics" icon={<BarChart2 size={20} />} />
            <MenuLink to="/dashboard/messages" label="Messages" icon={<Mail size={20} />} />
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700 hover:text-indigo-600"
          >
            <Menu size={24} />
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="bg-white md:hidden px-4 py-2 border-b space-y-2">
            <MenuLink to="/dashboard" label="Home" icon={<Home size={20} />} onClick={() => setMenuOpen(false)} />
            <MenuLink to="/dashboard/analytics" label="Analytics" icon={<BarChart2 size={20} />} onClick={() => setMenuOpen(false)} />
            <MenuLink to="/dashboard/messages" label="Messages" icon={<Mail size={20} />} onClick={() => setMenuOpen(false)} />
          </div>
        )}

        {/* Title */}
        <div className="text-center mt-10 mb-6">
          <h2 className="text-3xl font-semibold text-gray-800">Enquiries</h2>
        </div>

        {/* Loader */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <Loader2 className="animate-spin text-indigo-600 w-8 h-8" />
          </div>
        ) : (
          <div className="mx-auto w-full max-w-6xl px-4 overflow-x-auto">
            {Array.isArray(messages) && messages.length > 0 ? (
              <table className="min-w-full bg-white rounded-lg shadow-sm border border-gray-200">
                <thead className="bg-indigo-50">
                  <tr>
                    <TableHeader>Name</TableHeader>
                    <TableHeader>Email</TableHeader>
                    <TableHeader>Message</TableHeader>
                    <TableHeader>Actions</TableHeader>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {messages.map((msg, index) => (
                    <tr
                      key={msg._id}
                      className={`hover:bg-gray-50 transition ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      }`}
                    >
                      <TableData>{msg.name}</TableData>
                      <TableData>
                        <span className="text-indigo-600">{msg.email}</span>
                      </TableData>
                      <TableData>{msg.message}</TableData>
                      <TableData>
                        <button
                          onClick={() => handleDelete(msg._id)}
                          disabled={deletingId === msg._id}
                          className={`flex items-center justify-center gap-2 px-4 py-2 text-white rounded-md transition-all ${
                            deletingId === msg._id
                              ? 'bg-red-300 cursor-not-allowed'
                              : 'bg-red-500 hover:bg-red-600'
                          }`}
                        >
                          {deletingId === msg._id ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" /> Deleting...
                            </>
                          ) : (
                            <>
                              <Trash2 className="w-4 h-4" /> Delete
                            </>
                          )}
                        </button>
                      </TableData>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center text-gray-500 py-20">No enquiries found.</div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default MessagesTable;
