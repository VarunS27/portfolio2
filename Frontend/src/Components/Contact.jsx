import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Modal animation variants
const modalVariants = {
  hidden: { opacity: 0, y: "-50%", x: "-50%", scale: 0.8 },
  visible: { opacity: 1, y: "-50%", x: "-50%", scale: 1 },
  exit: { opacity: 0, y: "-50%", x: "-50%", scale: 0.8 },
};

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isThankYouVisible, setIsThankYouVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Open modal handler
  const openModal = () => setIsModalOpen(true);

  // Close modal handler & reset form
  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ name: '', email: '', message: '' });
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('https://varun-27-api.onrender.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      // Show Thank You modal and reset
      setIsModalOpen(false);
      setIsThankYouVisible(true);
      setFormData({ name: '', email: '', message: '' });

      // Auto-close thank you after 4 sec
      setTimeout(() => setIsThankYouVisible(false), 4000);

    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to send message. Please try again later!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-theme text-theme transition-colors duration-500 relative w-full py-20 px-6 flex flex-col items-center justify-center cursor-none"
    >
      {/* Section Heading */}
      <h2 className="text-4xl font-bold text-theme text-center mb-12">
        Contact Me
      </h2>

      {/* Trigger Button */}
      <motion.button
        onClick={openModal}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className="px-8 py-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all duration-300 shadow-md hover:shadow-indigo-500/50"
      >
        Send Message
      </motion.button>

      {/* Contact Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={closeModal}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-theme text-theme border border-theme p-8 rounded-2xl shadow-lg max-w-md w-full"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-semibold">Send a Message</h3>
                <button
                  onClick={closeModal}
                  className="text-xl font-bold text-theme hover:text-indigo-600"
                >
                  ×
                </button>
              </div>

              {/* Contact Form */}
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-theme text-theme border border-theme focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 outline-none transition duration-300"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-theme text-theme border border-theme focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 outline-none transition duration-300"
                />
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-theme text-theme border border-theme focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 outline-none transition duration-300 resize-none"
                ></textarea>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  className={`w-full px-5 py-3 rounded-lg ${
                    isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                  } text-white font-semibold transition-all duration-300 shadow-md hover:shadow-indigo-500/50`}
                >
                  {isSubmitting ? 'Sending...' : 'Send'}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thank You Modal */}
      <AnimatePresence>
        {isThankYouVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => setIsThankYouVisible(false)}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-theme text-theme border border-theme p-8 rounded-2xl shadow-lg max-w-md w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-semibold mb-4">Thank You! 🥰</h3>
              <p className="mb-6">Thanks for contacting me! I'll get back to you ASAP.</p>

              <motion.button
                onClick={() => setIsThankYouVisible(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all duration-300 shadow-md hover:shadow-indigo-500/50"
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
