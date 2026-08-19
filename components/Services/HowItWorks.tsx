"use client";

import React from 'react';
import { 
  FaUpload, 
  FaSearch, 
  FaFileAlt, // Use FaFileAlt instead of FaFileCheck
  FaChartLine, // Use FaChartLine instead of FaTrendingUp
  FaDownload,
  FaPlayCircle,
  FaArrowRight,
  FaCheckCircle // Alternative for file check
} from 'react-icons/fa';

const steps = [
  {
    number: '01',
    icon: <FaUpload className="w-8 h-8" />,
    title: 'Upload Resume',
    description: 'Upload your resume in PDF, DOC, or DOCX format'
  },
  {
    number: '02',
    icon: <FaSearch className="w-8 h-8" />,
    title: 'AI Analysis',
    description: 'Our AI scans and analyzes every aspect of your resume'
  },
  {
    number: '03',
    icon: <FaCheckCircle className="w-8 h-8" />, // Changed to FaCheckCircle
    title: 'Get Insights',
    description: 'Receive detailed feedback and improvement suggestions'
  },
  {
    number: '04',
    icon: <FaChartLine className="w-8 h-8" />, // Changed to FaChartLine
    title: 'Optimize',
    description: 'Implement recommendations to boost your score'
  },
  {
    number: '05',
    icon: <FaDownload className="w-8 h-8" />,
    title: 'Download & Apply',
    description: 'Download your optimized resume and start applying'
  }
];

const HowItWorks = ({ howItWorksInView = false }) => {
  const handleCTAClick = () => {
    window.location.href = '/auth/signup';
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          How It Works
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Get your resume analyzed in just 5 simple steps
        </p>
      </div>

      <div className="relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] transform -translate-y-1/2"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform ${howItWorksInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2`}
                style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-5xl font-bold text-gray-200 mb-4">{step.number}</div>
                <div className="inline-flex p-3 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 text-center">
        <button 
          onClick={handleCTAClick}
          className="group relative bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-12 py-4 rounded-2xl text-xl font-bold shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 flex items-center justify-center gap-4 mx-auto overflow-hidden"
        >
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <FaPlayCircle className="w-8 h-8 group-hover:animate-ping" />
          <span className="relative font-semibold">Start Your Free Analysis</span>
          <FaArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
        <p className="text-gray-600 mt-4 text-sm">
          No credit card required • Get results in seconds
        </p>
      </div>
    </div>
  );
};

export default HowItWorks;