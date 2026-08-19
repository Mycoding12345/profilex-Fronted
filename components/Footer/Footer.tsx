"use client";

import React from "react";
import Link from "next/link";
import {
  FaRobot,
  FaCheckCircle,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowRight,
  FaShieldAlt,
  FaLock,
  FaHeart,
  FaRocket,
  FaCrown,
  FaGem,
  FaStar,
  FaBolt,
  FaArrowUp,
  FaBrain,
  FaChartLine,
  FaMagic,
  FaBuilding,
  FaBook,
  FaCookie,
  FaChevronRight,
  FaAward,
  FaGlobe,
  FaUsers,
  FaBriefcase,
} from "react-icons/fa";
import ParticleBackground from "../Auth/ParticleBackground";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: "Resume Analysis", href: "/services" },
      { name: "ATS Compatibility", href: "/services" },
      { name: "Job Match Scoring", href: "/services" },
      { name: "Keyword Optimization", href: "/services" },
      { name: "Career Insights", href: "/services" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Team", href: "/about#team" },
      { name: "Careers", href: "/careers" },
      { name: "Press", href: "/press" },
      { name: "Blog", href: "/blog" },
    ],
    resources: [
      { name: "Help Center", href: "/help" },
      { name: "Documentation", href: "/docs" },
      { name: "API Reference", href: "/api" },
      { name: "Community", href: "/community" },
      { name: "Status", href: "/status" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  };

  const socialLinks = [
    { icon: <FaLinkedinIn />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <FaTwitter />, href: "https://twitter.com", label: "Twitter" },
    { icon: <FaFacebookF />, href: "https://facebook.com", label: "Facebook" },
    {
      icon: <FaInstagram />,
      href: "https://instagram.com",
      label: "Instagram",
    },
    { icon: <FaYoutube />, href: "https://youtube.com", label: "YouTube" },
    { icon: <FaGithub />, href: "https://github.com", label: "GitHub" },
  ];

  const features = [
    { icon: <FaBolt />, text: "Lightning Fast" },
    { icon: <FaBrain />, text: "AI Powered" },
    { icon: <FaChartLine />, text: "95% Accuracy" },
    { icon: <FaShieldAlt />, text: "Bank-Level Security" },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Premium Gradient Background with Multiple Layers */}
      <div className="absolute inset-0 z-0">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-90"></div>

        {/* Primary Color Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#5d81e4]/30 via-[#6d91f4]/20 to-[#7da1ff]/30 mix-blend-overlay"></div>

        {/* Radial Gradients for Depth */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#5d81e4]/40 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#3a5ec4]/30 via-transparent to-transparent"></div>

        {/* Diagonal Gradient Lines */}
        <div className="absolute inset-0 opacity-10">
          {/* <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, transparent 48%, #5d81e4 49%, #5d81e4 51%, transparent 52%),
                              linear-gradient(-45deg, transparent 48%, #6d91f4 49%, #6d91f4 51%, transparent 52%)`,
            backgroundSize: '60px 60px, 60px 60px',
          }}></div> */}
          <ParticleBackground />
        </div>

        {/* Subtle Noise Texture */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-[#5d81e4] to-[#7da1ff] opacity-20"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 20 + 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Top Shine Effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>

      <div className="relative z-10">
        {/* Newsletter Section with Glass Morphism */}
        {/* <div className="bg-gradient-to-r from-white/5 via-white/10 to-white/5 backdrop-blur-xl border-t border-white/10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center shadow-2xl">
                      <FaEnvelope className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-[#52c41a] to-[#63d42a] flex items-center justify-center shadow-lg">
                      <FaChevronRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-white bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                      Stay Ahead
                    </h3>
                    <p className="text-white/80 text-lg">With our exclusive insights</p>
                  </div>
                </div>
                <p className="text-white/90 max-w-lg text-lg leading-relaxed">
                  Join 50,000+ professionals getting weekly career tips, market insights, 
                  and AI-powered recommendations to accelerate their growth.
                </p>
              </div>
              
              <div className="w-full lg:w-96">
                <div className="relative">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      placeholder="Enter your work email"
                      className="flex-grow px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#5d81e4] focus:border-transparent shadow-lg text-lg"
                    />
                    <button className="group relative bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl overflow-hidden">
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      <FaArrowRight className="w-5 h-5" />
                      Subscribe
                    </button>
                  </div>
                  <p className="text-white/70 text-sm mt-4 text-center sm:text-left">
                    No spam. Unsubscribe anytime. Read our{' '}
                    <Link href="/privacy" className="text-white hover:text-[#52c41a] transition-colors">
                      Privacy Policy
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div> */}

        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
              {/* Brand Column */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center shadow-2xl">
                      <FaRobot className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-[#52c41a] to-[#63d42a] flex items-center justify-center shadow-lg">
                      <FaCheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <Link href="/" className="relative z-10">
                      <h1 className="text-2xl font-bold cursor-pointer">
                        <span className="text-[#7da1ff] text-[30px]">P</span>
                        <span className="text-white">rofilex</span>
                        <span className="text-[#52c41a]">.</span>
                      </h1>
                    </Link>
                    <p className="text-white/80 text-sm mt-1">
                      Enterprise AI Resume Intelligence
                    </p>
                  </div>
                </div>

                <p className="text-white/90 mb-8 max-w-lg text-lg leading-relaxed">
                  We're transforming career advancement through cutting-edge AI.
                  Trusted by professionals at Fortune 500 companies worldwide.
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#5d81e4] to-[#7da1ff] flex items-center justify-center shadow-lg">
                        <div className="text-white">{feature.icon}</div>
                      </div>
                      <span className="text-white font-medium">
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
              </div>

              {/* Links Columns */}
              <div>
                <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-3">
                  Product
                </h3>
                <ul className="space-y-4">
                  {footerLinks.product.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-white/80 hover:text-white transition-colors flex items-center gap-3 group"
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#5d81e4] to-[#7da1ff] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="group-hover:translate-x-2 transition-transform text-right">
                          {link.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-3">
                  Company
                </h3>
                <ul className="space-y-4">
                  {footerLinks.company.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-white/80 hover:text-white transition-colors flex items-center gap-3 group"
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#5d81e4] to-[#7da1ff] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="group-hover:translate-x-2 transition-transform">
                          {link.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-3">
                  Resources
                </h3>
                <ul className="space-y-4">
                  {footerLinks.resources.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-white/80 hover:text-white transition-colors flex items-center gap-3 group"
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#5d81e4] to-[#7da1ff] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="group-hover:translate-x-2 transition-transform">
                          {link.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="float-right mt-[-35px]">
              <div className="flex items-center gap-4">
                <span className="text-white/80 font-medium">Follow us:</span>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="w-11 h-11 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-[#5d81e4] hover:to-[#7da1ff] flex items-center justify-center text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl border border-white/10 hover:border-transparent"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact & Trust Section */}
          <div className="mt-4 pt-4 border-t border-white/10">
            {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-12"> */}
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-white bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                Global Headquarters
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#5d81e4] to-[#7da1ff] flex items-center justify-center shadow-lg flex-shrink-0">
                    <FaMapMarkerAlt className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-white">Location</h4>
                    <p className="text-white/80">
                      123 Innovation Drive
                      <br />
                      San Francisco, CA 94107
                      <br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#5d81e4] to-[#7da1ff] flex items-center justify-center shadow-lg flex-shrink-0">
                    <FaEnvelope className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-white">Email</h4>
                    <a
                      href="mailto:contact@profilex.ai"
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      contact@profilex.ai
                    </a>
                    <p className="text-white/60 text-sm mt-1">
                      Sales: sales@profilex.ai
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#5d81e4] to-[#7da1ff] flex items-center justify-center shadow-lg flex-shrink-0">
                    <FaPhone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-white">Phone</h4>
                    <a
                      href="tel:+14155550123"
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      +1 (415) 555-0123
                    </a>
                    <p className="text-white/60 text-sm mt-1">
                      Mon-Fri, 9AM-6PM PST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            {/* <div>
                <h3 className="text-2xl font-bold mb-8 text-white bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  Trust & Compliance
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                      <FaShieldAlt className="w-6 h-6 text-[#5d81e4]" />
                      <span className="text-white font-semibold">GDPR</span>
                    </div>
                    <p className="text-white/70 text-sm">Fully compliant with EU data protection</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                      <FaLock className="w-6 h-6 text-[#5d81e4]" />
                      <span className="text-white font-semibold">SOC 2</span>
                    </div>
                    <p className="text-white/70 text-sm">Type II certified security</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                      <FaGlobe className="w-6 h-6 text-[#6d91f4]" />
                      <span className="text-white font-semibold">ISO 27001</span>
                    </div>
                    <p className="text-white/70 text-sm">Information security certified</p>
                  </div>
                </div>
              </div> */}
            {/* </div> */}
          </div>

          {/* Bottom Bar */}
          <div className="mt-6 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-8">
                <Link
                  href="/privacy"
                  className="text-white/80 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  <FaLock className="w-4 h-4" />
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-white/80 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  <FaShieldAlt className="w-4 h-4" />
                  Terms of Service
                </Link>
                {/* <Link href="/cookies" className="text-white/80 hover:text-white transition-colors text-sm flex items-center gap-2">
                  <FaCookie className="w-4 h-4" />
                  Cookie Policy
                </Link> */}
              </div>

              <div className="flex items-center gap-3 text-white/80">
                {/* <FaHeart className="w-5 h-5 text-red-400 animate-pulse" /> */}
                <span className="text-sm">Crafted with excellence by</span>
                <span className="text-white font-bold">Profilex AI</span>
              </div>

              <div className="text-white/60 text-sm">
                © {currentYear} Profilex AI Technologies Inc. All rights
                reserved.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center z-50 border-2 border-white/30 group"
        aria-label="Back to top"
      >
        <FaArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
      </button>

      {/* Custom CSS for particle animation */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.2;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
