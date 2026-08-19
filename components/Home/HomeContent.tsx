// D:\profilex\profilex-fe\app\Home\page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FaRobot,
  FaBolt,
  FaBrain,
  FaChartLine,
  FaPlayCircle,
  FaUsers,
  FaClock,
  FaStar,
  FaCheckCircle,
  FaShieldAlt,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";

export default function HomePage() {
  const [featuresInView, setFeaturesInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setFeaturesInView(true);
          }
        });
      },
      { threshold: 0.2 },
    );

    const featuresSection = document.getElementById("features-section");
    if (featuresSection) {
      observer.observe(featuresSection);
    }

    return () => {
      if (featuresSection) {
        observer.unobserve(featuresSection);
      }
    };
  }, []);

  const handleCTAClick = () => {
    // Redirect to signup page
    window.location.href = "/auth/signup";
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-white/90">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/5 to-[#7da1ff]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-[#3a5ec4]/10 via-[#4a6fd8]/5 to-[#5d81e4]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-r from-[#4a6fd8]/10 via-[#5d81e4]/5 to-[#6d91f4]/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full">
          {/* Hero Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16">
            {/* Logo */}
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

            {/* Main Heading */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                Stop Reading{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                  Resumes
                </span>
              </h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-2xl md:text-3xl lg:text-4xl font-bold">
                <span className="text-gray-700">Let the</span>
                <div className="flex items-center gap-2">
                  <FaBrain className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                    AI Find the Best Matches
                  </span>
                  <FaBrain className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="max-w-3xl mx-auto mb-14">
              <div className="text-lg md:text-xl text-gray-700 text-center leading-relaxed bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/30 p-8 rounded-2xl border border-gray-200 shadow-sm">
                Our advanced{" "}
                <span className="font-semibold text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 to-[#6d91f4]/10 px-2 py-1 rounded">
                  AI technology
                </span>{" "}
                analyzes resumes, identifies top candidates, and matches them
                with your job requirements in seconds.{" "}
                <span className="font-semibold text-[#4a6fd8] bg-gradient-to-r from-[#4a6fd8]/10 to-[#5d81e4]/10 px-2 py-1 rounded">
                  Save time
                </span>
                ,
                <span className="font-semibold text-[#3a5ec4] bg-gradient-to-r from-[#3a5ec4]/10 to-[#4a6fd8]/10 px-2 py-1 rounded">
                  {" "}
                  reduce bias
                </span>
                , and hire the best talent faster than ever before.
              </div>
            </div>

            {/* Features Section */}
            <div id="features-section" className="mb-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Feature 1 */}
                <div
                  className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform ${featuresInView ? "animate-fade-in-up opacity-100 translate-y-0" : "opacity-0 translate-y-10"} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2`}
                >
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <FaBolt className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    Lightning Fast
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    Process thousands of resumes in minutes, not days. Get
                    instant candidate rankings based on your specific
                    requirements with our high-speed AI engine.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <span className="inline-flex items-center text-sm font-medium text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 px-4 py-2 rounded-full border border-[#5d81e4]/20">
                      <FaRocket className="w-4 h-4 mr-2" />
                      10x Faster Screening
                    </span>
                  </div>
                </div>

                {/* Feature 2 */}
                <div
                  className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform ${featuresInView ? "animate-fade-in-up opacity-100 translate-y-0" : "opacity-0 translate-y-10"} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2`}
                  style={{ animationDelay: "0.2s" }}
                >
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <FaBrain className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    Intelligent Matching
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    Our AI understands context, skills, and experience nuances
                    to find candidates who are truly the best fit, not just
                    keyword matches.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <span className="inline-flex items-center text-sm font-medium text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 px-4 py-2 rounded-full border border-[#5d81e4]/20">
                      <FaBrain className="w-4 h-4 mr-2" />
                      95% Match Accuracy
                    </span>
                  </div>
                </div>

                {/* Feature 3 */}
                <div
                  className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform ${featuresInView ? "animate-fade-in-up opacity-100 translate-y-0" : "opacity-0 translate-y-10"} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2`}
                  style={{ animationDelay: "0.4s" }}
                >
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <FaChartLine className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    Bias Reduction
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    Focus purely on skills and qualifications while our
                    algorithms minimize unconscious bias, promoting diversity
                    and inclusion.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <span className="inline-flex items-center text-sm font-medium text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 px-4 py-2 rounded-full border border-[#5d81e4]/20">
                      <FaShieldAlt className="w-4 h-4 mr-2" />
                      Fair & Unbiased Screening
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center mb-14">
              <button
                onClick={handleCTAClick}
                className="group relative bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-12 py-6 rounded-2xl text-xl font-bold shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 flex items-center justify-center gap-4 mx-auto overflow-hidden"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <FaPlayCircle className="w-8 h-8 group-hover:animate-ping" />
                <span className="relative font-semibold">
                  Start Your Free Trial Now
                </span>
                <FaArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-white/40 rounded-full blur-sm group-hover:w-full group-hover:h-2 transition-all duration-300" />
              </button>
              <p className="text-gray-600 mt-4 text-sm">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
              {/* Stat 1 */}
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaClock className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">
                      98%
                    </div>
                    <div className="text-gray-600 font-medium">Time Saved</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Average time reduction in resume screening
                </p>
              </div>

              {/* Stat 2 */}
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaUsers className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">
                      10K+
                    </div>
                    <div className="text-gray-600 font-medium">
                      Resumes Processed
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Successfully analyzed resumes monthly
                </p>
              </div>

              {/* Stat 3 */}
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaStar className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">
                      4.9/5
                    </div>
                    <div className="text-gray-600 font-medium">User Rating</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Based on 1,200+ customer reviews
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] p-10 rounded-2xl shadow-xl border border-white/30">
            <div className="text-white/95 mb-8">
              <p className="text-3xl font-bold mb-3 bg-gradient-to-r from-white via-blue-100 to-white text-transparent bg-clip-text">
                Profilex AI Resume Matcher
              </p>
              <p className="text-lg text-white/85">
                © 2023 | Revolutionizing Recruitment with AI
              </p>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-white/85">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <FaRobot className="w-5 h-5" />
                <span>Powered by Advanced AI</span>
              </div>
              <div className="hidden md:block h-8 w-px bg-white/30" />
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <FaShieldAlt className="w-5 h-5" />
                <span>Enterprise Security</span>
              </div>
              <div className="hidden md:block h-8 w-px bg-white/30" />
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <FaCheckCircle className="w-5 h-5" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(1deg);
          }
          66% {
            transform: translateY(5px) rotate(-1deg);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
