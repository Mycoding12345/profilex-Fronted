"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";

// React Icons
import {
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaUserCircle,
  FaHome,
  FaBriefcase,
  FaUsers,
  FaDollarSign,
  FaQuestionCircle,
  FaChartLine,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navItems = [
    { name: "Home", href: "/dashboard" },
    { name: "Services", href: "/services" },
    { name: "Works", href: "/works" },
    { name: "About Us", href: "/about" },
    { name: "Pricing", href: "/pricing" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full flex items-center justify-between px-6 md:px-10 py-4 relative z-[9999]"
    >
      {/* EXACT SAME BACKGROUND AS FOOTER */}
      <div className="absolute inset-0 z-0">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-800"></div>

        {/* Primary Color Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#6781e4]/30 via-[#6d91f4]/20 to-[#7da1ff]/30 mix-blend-overlay"></div>

        {/* Top Gradient */}
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-[#5d81e4]/40 via-transparent to-transparent"></div>

        {/* Subtle Noise Texture */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Top Shine Effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent z-10"></div>

      {/* Logo - EXACTLY SAME AS BEFORE */}
      <Link href="/" className="relative z-10">
        <h1 className="text-2xl font-bold cursor-pointer">
          <span className="text-[#7da1ff] text-[30px]">P</span>
          <span className="text-white">rofilex</span>
          <span className="text-[#52c41a]">.</span>
        </h1>
      </Link>

      {/* Menu - Updated with glass morphism */}
      <ul className="hidden md:flex gap-1 relative z-10">
        {navItems.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className={`
                flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300
                ${
                  pathname === item.href
                    ? "bg-white/20 backdrop-blur-sm text-white shadow-lg border border-white/20"
                    : "text-white/80 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10"
                }
              `}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Profile Section - Updated with glass morphism */}
      <div className="relative z-10" ref={dropdownRef}>
        {/* Profile Icon Button */}
        <button
          onClick={(e) => {
            e.stopPropagation(); // ✅ IMPORTANT
            setOpen(!open);
          }}
          className={`
    w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300
    backdrop-blur-sm border
    ${
      open
        ? "bg-white/20 text-white border-white/30 shadow-lg"
        : "bg-white/10 text-white/90 hover:text-white hover:bg-white/20 border-white/20 hover:border-white/30"
    }
  `}
        >
          <FaUserCircle size={28} />
        </button>

        {/* Dropdown - EXACT SAME STYLE AS FOOTER */}
        {/* Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              onClick={(e) => e.stopPropagation()} // ✅ ADD
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-3 w-56 rounded-2xl shadow-2xl z-[10000]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(62, 87, 131, 0.95) 0%, rgba(26, 32, 44, 0.95) 100%)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {/* Profile */}
              <button
                onClick={() => {
                  setOpen(false);
                  router.push("/profile"); // or "/settings"
                }}
                className="flex items-center gap-3 px-5 py-3 text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              >
                <FaUser className="w-4 h-4 text-white" />
                <span className="font-medium">Profile</span>
              </button>

              {/* Settings */}
              <button
                onClick={() => {
                  setOpen(false);
                  router.push("/settings");
                }}
                className="flex items-center gap-3 px-5 py-3 text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              >
                <FaCog className="w-4 h-4 text-white" />
                Settings
              </button>

              {/* Divider */}
              <div className="border-t border-white/10 my-1"></div>

              {/* Logout */}
              <button
                onClick={() => {
                  setOpen(false); // ✅ ADD
                  localStorage.removeItem("token");
                  window.location.href = "/";
                }}
                className="w-full flex items-center gap-3 px-5 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
              >
                <FaSignOutAlt className="w-4 h-4" />
                <span className="font-medium">Logout</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
