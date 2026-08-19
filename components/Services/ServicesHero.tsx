"use client";

import React from 'react';
import { 
  FaUpload, 
  FaShieldAlt, 
  FaChartLine, // Changed from FaTrendingUp to FaChartLine
  FaRobot,
  FaCheckCircle 
} from 'react-icons/fa';

const ServicesHero = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-white/90">
      {/* Background elements - SAME AS HOME PAGE */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/5 to-[#7da1ff]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-[#3a5ec4]/10 via-[#4a6fd8]/5 to-[#5d81e4]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-r from-[#4a6fd8]/10 via-[#5d81e4]/5 to-[#6d91f4]/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16">
            {/* Logo - SAME AS HOME PAGE */}
            <div className="flex justify-center mb-10">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center shadow-lg animate-float">
                  <FaRobot className="w-14 h-14 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-[#52c41a] to-[#63d42a] rounded-full flex items-center justify-center shadow-lg">
                  <FaCheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">Resume</span>
              </h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-2xl md:text-3xl lg:text-4xl font-bold mb-10">
                <span className="text-gray-700">Elevate Your</span>
                <div className="flex items-center gap-2">
                  <FaChartLine className="w-8 h-8 text-[#6d91f4] animate-pulse" /> {/* Changed here */}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                    Career with AI
                  </span>
                  <FaChartLine className="w-8 h-8 text-[#6d91f4] animate-pulse" /> {/* Changed here */}
                </div>
              </div>

              <div className="max-w-3xl mx-auto mb-14">
                <div className="text-lg md:text-xl text-gray-700 text-center leading-relaxed bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/30 p-8 rounded-2xl border border-gray-200 shadow-sm">
                  AI-powered <span className="font-semibold text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 to-[#6d91f4]/10 px-2 py-1 rounded">resume analysis</span> 
                  that provides actionable insights to make your resume stand out to employers. 
                  <span className="font-semibold text-[#4a6fd8] bg-gradient-to-r from-[#4a6fd8]/10 to-[#5d81e4]/10 px-2 py-1 rounded"> Save time</span>, 
                  <span className="font-semibold text-[#3a5ec4] bg-gradient-to-r from-[#3a5ec4]/10 to-[#4a6fd8]/10 px-2 py-1 rounded"> reduce bias</span>, 
                  and hire the best talent faster than ever before.
                </div>
              </div>

              {/* Features - SAME CARD STYLE AS HOME PAGE */}
              <div className="flex flex-col md:flex-row justify-center gap-6 mb-12 max-w-4xl mx-auto">
                <div className="flex items-center gap-3 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FaUpload className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-medium text-gray-800">Easy Upload</span>
                </div>
                <div className="flex items-center gap-3 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FaShieldAlt className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-medium text-gray-800">Secure & Private</span>
                </div>
                <div className="flex items-center gap-3 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FaChartLine className="w-6 h-6 text-white" /> {/* Changed here */}
                  </div>
                  <span className="text-lg font-medium text-gray-800">Career Growth</span>
                </div>
              </div>

              <button className="group relative bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-12 py-4 rounded-2xl text-xl font-bold shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 flex items-center justify-center gap-4 mx-auto overflow-hidden">
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <FaCheckCircle className="w-8 h-8" />
                <span className="relative font-semibold">Get Started Free</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ServicesHero;