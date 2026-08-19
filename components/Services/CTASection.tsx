"use client";

import React from 'react';
import { 
  FaUpload, 
  FaRocket, 
  FaGem, // Using FaGem instead of FaSparkles
  FaPlayCircle,
  FaChartLine,
  FaUsers,
  FaClock,
  FaStar
} from 'react-icons/fa';

const CTASection = () => {
  const handleCTAClick = () => {
    window.location.href = '/dashboard';
  };

  return (
    <div className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] rounded-3xl p-12 shadow-xl border border-white/30 relative overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>
      
      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
          <FaGem className="w-5 h-5 text-white" />
          <span className="font-semibold text-white">Limited Time Offer</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Career?
        </h2>
        
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Upload your resume now and get your first analysis absolutely free. 
          No strings attached.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button 
            onClick={handleCTAClick}
            className="group bg-white text-[#5d81e7] hover:bg-gray-100 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3"
          >
            <FaUpload className="w-5 h-5 group-hover:animate-bounce" />
            Upload Resume Now
          </button>
          <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
            <FaRocket className="w-5 h-5" />
            See Live Demo
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
          <div className="text-center bg-white/10 backdrop-blur-sm p-4 rounded-xl">
            <div className="text-3xl font-bold flex items-center justify-center gap-2">
              <FaUsers className="w-8 h-8" />
              100K+
            </div>
            <div className="text-sm opacity-90 mt-2">Resumes Analyzed</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-sm p-4 rounded-xl">
            <div className="text-3xl font-bold flex items-center justify-center gap-2">
              <FaStar className="w-8 h-8" />
              98%
            </div>
            <div className="text-sm opacity-90 mt-2">User Satisfaction</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-sm p-4 rounded-xl">
            <div className="text-3xl font-bold flex items-center justify-center gap-2">
              <FaChartLine className="w-8 h-8" />
              3.5x
            </div>
            <div className="text-sm opacity-90 mt-2">More Interviews</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-sm p-4 rounded-xl">
            <div className="text-3xl font-bold flex items-center justify-center gap-2">
              <FaClock className="w-8 h-8" />
              24/7
            </div>
            <div className="text-sm opacity-90 mt-2">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTASection;