"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  FaRobot,
  FaCheckCircle,
  FaChartLine,
  FaUsers,
  FaStar,
  FaArrowRight,
  FaPlayCircle,
  FaBolt,
  FaBrain,
  FaMagic,
  FaShieldAlt,
  FaRocket,
  FaLightbulb,
  FaGraduationCap,
  FaBriefcase,
  FaIndustry,
  FaUserCheck,
  FaFileAlt,
  FaDownload,
  FaArrowUp,
  FaMedal,
  FaCrown,
  FaGem,
  FaUpload,
  FaClock
} from 'react-icons/fa';
import Navbar from '@/components/dashboard/Navbar';
import Footer from '@/components/Footer/Footer';

interface CaseStudy {
  id: number;
  name: string;
  role: string;
  company: string;
  beforeScore: number;
  afterScore: number;
  improvement: string;
  testimonial: string;
  duration: string;
  icon: React.ReactNode;
  color: string;
}

interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  duration: string;
}

export default function WorksPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [statsInView, setStatsInView] = useState(false);
  const [processInView, setProcessInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'stats-section') {
              setStatsInView(true);
            } else if (entry.target.id === 'process-section') {
              setProcessInView(true);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const statsSection = document.getElementById('stats-section');
    const processSection = document.getElementById('process-section');
    
    if (statsSection) observer.observe(statsSection);
    if (processSection) observer.observe(processSection);

    return () => {
      if (statsSection) observer.unobserve(statsSection);
      if (processSection) observer.unobserve(processSection);
    };
  }, []);

  const caseStudies: CaseStudy[] = [
    {
      id: 1,
      name: 'Alex Johnson',
      role: 'Software Engineer',
      company: 'Google',
      beforeScore: 45,
      afterScore: 92,
      improvement: 'Received 8 interviews in 2 weeks',
      testimonial: 'The AI analysis pinpointed exactly what was missing. Landed my dream job at Google!',
      duration: '2 weeks',
      icon: <FaBrain />,
      color: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
    },
    {
      id: 2,
      name: 'Sarah Miller',
      role: 'Marketing Director',
      company: 'Facebook',
      beforeScore: 38,
      afterScore: 88,
      improvement: '3 job offers within 3 weeks',
      testimonial: 'Keyword optimization increased my visibility by 300%. Amazing results!',
      duration: '3 weeks',
      icon: <FaMagic />,
      color: 'from-[#4a6fd8] via-[#5d81e4] to-[#6d91f4]'
    },
    {
      id: 3,
      name: 'David Chen',
      role: 'Data Scientist',
      company: 'Amazon',
      beforeScore: 52,
      afterScore: 95,
      improvement: '90% more interview calls',
      testimonial: 'The ATS compatibility check was a game-changer. Highly recommended!',
      duration: '1 week',
      icon: <FaChartLine />,
      color: 'from-[#3a5ec4] via-[#4a6fd8] to-[#5d81e4]'
    },
    {
      id: 4,
      name: 'Jessica Williams',
      role: 'Product Manager',
      company: 'Microsoft',
      beforeScore: 41,
      afterScore: 87,
      improvement: '5x more recruiter responses',
      testimonial: 'As a career switcher, the AI guidance was invaluable. Got 4 offers!',
      duration: '4 weeks',
      icon: <FaRocket />,
      color: 'from-[#3a5ec4] via-[#4a6fd8] to-[#5d81e4]'
    },
    {
      id: 5,
      name: 'Michael Brown',
      role: 'UX Designer',
      company: 'Apple',
      beforeScore: 48,
      afterScore: 90,
      improvement: 'From 0 to 6 interviews',
      testimonial: 'The content improvement suggestions transformed my resume completely.',
      duration: '2 weeks',
      icon: <FaLightbulb />,
      color: 'from-[#3a5ec4] via-[#4a6fd8] to-[#5d81e4]'
    },
    {
      id: 6,
      name: 'Emily Davis',
      role: 'Recent Graduate',
      company: 'Netflix',
      beforeScore: 35,
      afterScore: 85,
      improvement: 'Landed first job in tech',
      testimonial: 'As a new grad, the industry insights helped me stand out. Thank you!',
      duration: '3 weeks',
      icon: <FaGraduationCap />,
      color: 'from-[#3a5ec4] via-[#4a6fd8] to-[#5d81e4]'
    }
  ];

  const processSteps: ProcessStep[] = [
    {
      id: 1,
      title: 'Upload & Analyze',
      description: 'Upload your resume and our AI scans it for key metrics',
      icon: <FaUpload />,
      duration: '30 seconds'
    },
    {
      id: 2,
      title: 'Get AI Insights',
      description: 'Receive detailed analysis with actionable suggestions',
      icon: <FaBrain />,
      duration: 'Instant'
    },
    {
      id: 3,
      title: 'Optimize Resume',
      description: 'Implement AI recommendations to boost your score',
      icon: <FaMagic />,
      duration: '15-30 minutes'
    },
    {
      id: 4,
      title: 'Apply & Succeed',
      description: 'Download optimized resume and start getting interviews',
      icon: <FaDownload />,
      duration: 'Immediate results'
    }
  ];

  const filteredCaseStudies = activeTab === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.role.toLowerCase().includes(activeTab));

  const categories = [
    { id: 'all', name: 'All Success Stories', count: caseStudies.length },
    { id: 'engineer', name: 'Engineers', count: 2 },
    { id: 'marketing', name: 'Marketing', count: 1 },
    { id: 'designer', name: 'Designers', count: 1 },
    { id: 'graduate', name: 'Graduates', count: 1 },
    { id: 'manager', name: 'Managers', count: 1 }
  ];

  return (
    <>
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Background elements - SAME AS HOME PAGE */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/5 to-[#7da1ff]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-[#3a5ec4]/10 via-[#4a6fd8]/5 to-[#5d81e4]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-r from-[#4a6fd8]/10 via-[#5d81e4]/5 to-[#6d91f4]/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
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
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                See Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">Work</span> in Action
              </h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
                <span className="text-gray-700">Real</span>
                <div className="flex items-center gap-2">
                  <FaChartLine className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                    Success Stories
                  </span>
                  <FaChartLine className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                </div>
              </div>
              
              <div className="max-w-3xl mx-auto">
                <div className="text-lg md:text-xl text-gray-700 text-center leading-relaxed bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/30 p-8 rounded-2xl border border-gray-200 shadow-sm">
                  Discover how our AI-powered resume analysis has transformed careers and helped thousands 
                  land their dream jobs at top companies. See the 
                  <span className="font-semibold text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 to-[#6d91f4]/10 px-2 py-1 rounded ml-2">remarkable results</span> 
                  for yourself.
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div id="stats-section" className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
              <div className={`text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-500 ${statsInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} hover:shadow-xl hover:-translate-y-1`}>
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaUsers className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">10K+</div>
                    <div className="text-gray-600 font-medium">Success Stories</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Professionals transformed</p>
              </div>

              <div className={`text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-500 ${statsInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} hover:shadow-xl hover:-translate-y-1`}
                   style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaStar className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">94%</div>
                    <div className="text-gray-600 font-medium">Success Rate</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Users get more interviews</p>
              </div>

              <div className={`text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-500 ${statsInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} hover:shadow-xl hover:-translate-y-1`}
                   style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaBolt className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">3.5x</div>
                    <div className="text-gray-600 font-medium">Faster Results</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Compared to manual review</p>
              </div>

              <div className={`text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-500 ${statsInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} hover:shadow-xl hover:-translate-y-1`}
                   style={{ animationDelay: '0.3s' }}>
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaBriefcase className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">50+</div>
                    <div className="text-gray-600 font-medium">Top Companies</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">FAANG & Fortune 500</p>
              </div>
            </div>
          </div>

          {/* Process Section */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How It Works For You
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Simple 4-step process to transform your career
              </p>
            </div>

            <div id="process-section" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div
                  key={step.id}
                  className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform ${processInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-center mb-6">
                    <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <div className="text-2xl font-bold text-gray-400 mb-2">Step {step.id}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 mb-4">{step.description}</p>
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 px-4 py-2 rounded-full border border-[#5d81e4]/20">
                      <FaClock className="w-4 h-4" />
                      {step.duration}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <button className="group relative bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-12 py-6 rounded-2xl text-xl font-bold shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 flex items-center justify-center gap-4 mx-auto overflow-hidden">
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <FaPlayCircle className="w-8 h-8 group-hover:animate-ping" />
                <span className="relative font-semibold">Start Your Success Story</span>
                <FaArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>
          </div>

          {/* Case Studies Section */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Real Success Stories
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                See how professionals transformed their careers with our AI
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeTab === category.id 
                    ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white shadow-lg' 
                    : 'bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-700 hover:text-[#5d81e4] border border-gray-200 hover:border-[#5d81e4]/30'
                  }`}
                >
                  {category.name}
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${activeTab === category.id ? 'bg-white/20 text-white' : 'bg-[#5d81e4]/10 text-[#5d81e4]'}`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Case Studies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCaseStudies.map((study) => (
                <div
                  key={study.id}
                  className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 hover:border-[#5d81e4]/30 overflow-hidden group"
                >
                  {/* Score Improvement Bar */}
                  <div className="p-6 bg-gradient-to-r from-white to-blue-50/30 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${study.color} flex items-center justify-center`}>
                          <div className="text-white">
                            {study.icon}
                          </div>
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{study.name}</h3>
                          <p className="text-sm text-gray-600">{study.role}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">Duration</div>
                        <div className="font-semibold text-gray-900">{study.duration}</div>
                      </div>
                    </div>

                    {/* Score Comparison */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Before: {study.beforeScore}%</span>
                        <span>After: {study.afterScore}%</span>
                      </div>
                      <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="absolute h-full bg-gradient-to-r from-gray-400 to-gray-300"
                          style={{ width: `${study.beforeScore}%` }}
                        />
                        <div 
                          className="absolute h-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] rounded-full"
                          style={{ width: `${study.afterScore}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-sm font-medium text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 px-4 py-2 rounded-full border border-[#5d81e4]/20">
                      <FaArrowUp className="w-4 h-4" />
                      {study.improvement}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                        <FaBriefcase className="w-4 h-4 text-[#5d81e4]" />
                      </div>
                      <span className="font-medium text-gray-900">{study.company}</span>
                    </div>

                    <p className="text-gray-700 italic mb-6 leading-relaxed">
                      "{study.testimonial}"
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                        ))}
                      </div>
                      <button className="text-sm font-medium text-[#5d81e4] hover:text-[#4a6fd8] transition-colors flex items-center gap-2 group">
                        View Full Story
                        <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View More */}
            <div className="mt-12 text-center">
              <button className="group bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-900 border-2 border-gray-300 hover:border-[#5d81e4] px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 mx-auto shadow-lg hover:shadow-xl">
                <FaUsers className="w-5 h-5 text-[#5d81e4] group-hover:animate-pulse" />
                View More Success Stories
                <FaArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] rounded-3xl p-12 shadow-xl border border-white/30">
            <div className="text-center text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Write Your Success Story?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Join thousands of professionals who transformed their careers with our AI resume analysis
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="group bg-white text-[#5d81e4] hover:bg-gray-100 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3">
                  <FaPlayCircle className="w-5 h-5 group-hover:animate-pulse" />
                  Start Free Analysis
                </button>
                <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
                  <FaChartLine className="w-5 h-5" />
                  See More Results
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
        </>
  );
}