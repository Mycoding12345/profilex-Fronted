"use client";

import React from 'react';
import { 
  FaStar, 
  FaQuoteLeft,
  FaUserCircle
} from 'react-icons/fa';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Software Engineer at Google',
    content: 'The ATS compatibility score helped me land 3 interviews in one week!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Marketing Director',
    content: 'Keyword optimization increased my resume visibility by 70%. Got my dream job!',
    rating: 5,
  },
  {
    name: 'Jessica Williams',
    role: 'Recent Graduate',
    content: 'As a new grad, the industry benchmarks helped me understand what employers look for.',
    rating: 5,
  }
];

const Testimonials = ({ testimonialsInView = false }) => {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-full px-6 py-2 mb-6 border border-[#5d81e4]/20">
          <FaQuoteLeft className="w-5 h-5 text-[#5d81e4]" />
          <span className="font-semibold text-[#5d81e4]">Success Stories</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Trusted by Thousands of Job Seekers
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          See how our resume analysis has transformed careers
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform ${testimonialsInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center gap-2 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FaStar key={i} className="w-5 h-5 fill-[#FFD700] text-[#FFD700]" />
              ))}
            </div>
            
            <p className="text-gray-700 text-lg italic mb-8 leading-relaxed">
              "{testimonial.content}"
            </p>
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center text-white font-bold text-xl">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                <p className="text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-6">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] border-2 border-white"></div>
            ))}
          </div>
          <div className="text-left">
            <p className="font-bold text-gray-900 text-lg">Join 10,000+ successful members</p>
            <p className="text-gray-600">Average interview rate increase: 3.5x</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;