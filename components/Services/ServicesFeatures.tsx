"use client";

import React from 'react';
import { 
  FaCheckCircle, 
  FaBolt, 
  FaChartBar, 
  FaBullseye, 
  FaFileAlt, 
  FaUsers,
  FaSearch,
  FaMagic
} from 'react-icons/fa';

const features = [
  {
    icon: <FaFileAlt className="w-10 h-10" />,
    title: 'Resume Parsing',
    description: 'Advanced AI extracts key information from your resume with 99% accuracy.',
  },
  {
    icon: <FaChartBar className="w-10 h-10" />,
    title: 'ATS Compatibility',
    description: 'Check how well your resume performs with Applicant Tracking Systems.',
  },
  {
    icon: <FaBullseye className="w-10 h-10" />,
    title: 'Job Match Scoring',
    description: 'Get a compatibility score for specific job descriptions.',
  },
  {
    icon: <FaMagic className="w-10 h-10" />,
    title: 'Keyword Optimization',
    description: 'AI suggests relevant keywords to increase visibility.',
  },
  {
    icon: <FaCheckCircle className="w-10 h-10" />,
    title: 'Content Improvement',
    description: 'Actionable suggestions to enhance your resume content.',
  },
  {
    icon: <FaUsers className="w-10 h-10" />,
    title: 'Industry Standards',
    description: 'Compare your resume against industry benchmarks.',
  }
];

const ServicesFeatures = ({ featuresInView = false }) => {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Comprehensive Resume Analysis
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Our AI-powered platform offers everything you need to create a winning resume
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform ${featuresInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              {feature.title}
            </h3>
            <p className="text-gray-600 text-center leading-relaxed">
              {feature.description}
            </p>
            <div className="mt-6 flex justify-center">
              <span className="inline-flex items-center text-sm font-medium text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 px-4 py-2 rounded-full border border-[#5d81e4]/20">
                <FaCheckCircle className="w-4 h-4 mr-2" />
                Learn More
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesFeatures;