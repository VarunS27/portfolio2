import React from "react";
import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaChalkboardTeacher,
  FaCodeBranch,
  FaUserTie,
} from "react-icons/fa";

const experiences = [
  {
    role: "Intern - Full-Stack Web Developer",
    company: "Vitrag Estates Agency",
    duration: "Dec 2024 - Jan 2025",
    icon: <FaLaptopCode size={24} />,
  },
  {
    role: "Web Development Intern",
    company: "CodSoft",
    duration: "Oct 2023 - Sept 2023",
    icon: <FaCodeBranch size={24} />,
  },
  {
    role: "Teacher & Lab Manager",
    company: "Raj Computers",
    duration: "2022 - 2023",
    icon: <FaChalkboardTeacher size={24} />,
  },
  {
    role: "Laravel Developer",
    company: "Winchester Technologies",
    duration: "Aug 2022 - Oct 2022",
    icon: <FaUserTie size={24} />,
  },
];

const Experience = ({ theme }) => {
  const isDark = theme === "dark";

  // Dynamic Colors
  const dotColor = isDark ? "bg-yellow-400" : "bg-gray-800";
  const dotGlow = isDark ? "before:bg-yellow-400/20" : "before:bg-gray-800/10";
  const lineColor = isDark
    ? "bg-yellow-400/30"
    : "bg-gray-800/40";
  const cardBg = isDark
    ? "bg-gray-900/60 border-yellow-400/20"
    : "bg-white/70 border-gray-800/10";
  const shadowColor = isDark
    ? "group-hover:shadow-yellow-500/30"
    : "group-hover:shadow-gray-400/30";
  const roleText = isDark ? "text-yellow-400" : "text-gray-800";
  const companyText = isDark ? "text-yellow-300" : "text-gray-600";
  const durationText = isDark ? "text-gray-400" : "text-gray-500";

  return (
    <section
      id="experience"
      className={`relative w-full py-16 md:py-20 px-4 sm:px-8 flex flex-col items-center transition-all duration-500 ${
        isDark
          ? "bg-gray-950 text-white"
          : "bg-gray-100 text-gray-900"
      } bg-theme text-theme cursor-none`}
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center">
        Experience
      </h2>

      <div
        className={`relative border-l-2 ${
          isDark ? "border-gray-700" : "border-gray-300"
        } w-full max-w-md sm:max-w-2xl md:max-w-3xl mx-auto`}
      >
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="mb-10 sm:mb-12 pl-8 sm:pl-10 relative group"
          >
            {/* Timeline Dot */}
            <span
              className={`absolute left-[-10px] sm:left-[-12px] top-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full ${dotColor} border-2 border-white z-10 before:content-[''] before:absolute before:inset-0 before:rounded-full before:blur-md before:animate-ping ${dotGlow}`}
            />

            {/* Connecting Line */}
            <div
              className={`absolute left-[-2px] top-0 w-[2px] h-full ${lineColor} bg-gradient-to-b ${
                isDark
                  ? "from-yellow-400/60 to-yellow-400/10"
                  : "from-gray-800/40 to-gray-800/10"
              } animate-pulse`}
            />

            {/* Content Card */}
            <div
              className={`backdrop-blur-lg rounded-xl px-4 py-5 sm:px-6 sm:py-6 shadow-lg transition-all duration-300 ${cardBg} ${shadowColor} border`}
            >
              <div
                className={`flex items-center gap-2 sm:gap-3 mb-2 ${roleText}`}
              >
                {exp.icon}
                <h3 className="text-lg sm:text-xl font-semibold">
                  {exp.role}
                </h3>
              </div>
              <p
                className={`text-sm sm:text-base mb-1 ${companyText}`}
              >
                {exp.company}
              </p>
              <p className={`text-xs sm:text-sm ${durationText}`}>
                {exp.duration}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
