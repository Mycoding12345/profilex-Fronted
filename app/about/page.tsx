"use client";

import Navbar from '@/components/dashboard/Navbar';
import Footer from '@/components/Footer/Footer';
import { useState, useEffect } from 'react';
import { 
  FaRobot,
  FaCheckCircle,
  FaUsers,
  FaRocket,
  FaLightbulb,
  FaShieldAlt,
  FaHeart,
  FaAward,
  FaGlobe,
  FaChartLine,
  FaHandshake,
  FaBullseye,
  FaStar,
  FaClock,
  FaMedal,
  FaCrown,
  FaGem,
  FaBrain,
  FaMagic,
  FaBolt,
  FaQuoteLeft,
  FaArrowRight,
  FaPlayCircle,
  FaLinkedin,
  FaTwitter,
  FaGithub
} from 'react-icons/fa';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  avatarColor: string;
  icon: React.ReactNode;
}

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function AboutPage() {
  const [teamInView, setTeamInView] = useState(false);
  const [milestonesInView, setMilestonesInView] = useState(false);
  const [valuesInView, setValuesInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'team-section') {
              setTeamInView(true);
            } else if (entry.target.id === 'milestones-section') {
              setMilestonesInView(true);
            } else if (entry.target.id === 'values-section') {
              setValuesInView(true);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const teamSection = document.getElementById('team-section');
    const milestonesSection = document.getElementById('milestones-section');
    const valuesSection = document.getElementById('values-section');
    
    if (teamSection) observer.observe(teamSection);
    if (milestonesSection) observer.observe(milestonesSection);
    if (valuesSection) observer.observe(valuesSection);

    return () => {
      if (teamSection) observer.unobserve(teamSection);
      if (milestonesSection) observer.unobserve(milestonesSection);
      if (valuesSection) observer.unobserve(valuesSection);
    };
  }, []);

  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'CEO & Founder',
      bio: 'Former Google AI researcher with 15+ years in machine learning and HR tech. Passionate about making AI accessible for career growth.',
      expertise: ['AI/ML', 'HR Technology', 'Product Strategy'],
      avatarColor: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]',
      icon: <FaBrain />
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CTO',
      bio: 'Ex-Microsoft engineer specializing in natural language processing and scalable AI systems. Built platforms serving 10M+ users.',
      expertise: ['NLP', 'System Architecture', 'Cloud Computing'],
      avatarColor: 'from-[#4a6fd8] via-[#5d81e4] to-[#6d91f4]',
      icon: <FaRocket />
    },
    {
      id: 3,
      name: 'Jessica Williams',
      role: 'Head of Product',
      bio: 'Former LinkedIn product manager focused on career development tools. Created products used by 5M+ professionals worldwide.',
      expertise: ['UX Design', 'Product Management', 'User Research'],
      avatarColor: 'from-[#3a5ec4] via-[#4a6fd8] to-[#5d81e4]',
      icon: <FaMagic />
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Lead AI Engineer',
      bio: 'PhD in Computer Science from Stanford. Specializes in resume parsing algorithms and bias detection in hiring.',
      expertise: ['Computer Vision', 'Algorithm Design', 'Data Science'],
      avatarColor: 'from-[#6d91f4] via-[#7da1ff] to-[#8da9ff]',
      icon: <FaBolt />
    }
  ];

  const milestones: Milestone[] = [
    {
      year: '2021',
      title: 'Founded',
      description: 'Started with a vision to democratize career advancement through AI',
      icon: <FaLightbulb />
    },
    {
      year: '2022',
      title: 'First AI Model',
      description: 'Launched our proprietary resume analysis algorithm',
      icon: <FaRobot />
    },
    {
      year: '2023',
      title: '10K Users',
      description: 'Reached milestone of helping 10,000 professionals',
      icon: <FaUsers />
    },
    {
      year: '2024',
      title: 'Series A Funding',
      description: 'Raised $10M to scale our technology',
      icon: <FaChartLine />
    },
    {
      year: '2025',
      title: 'Global Expansion',
      description: 'Expanded services to 50+ countries worldwide',
      icon: <FaGlobe />
    }
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We constantly push boundaries in AI technology to deliver cutting-edge solutions',
      icon: <FaLightbulb />,
      color: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
    },
    {
      title: 'Empathy',
      description: 'We understand the job search journey and build tools that genuinely help',
      icon: <FaHeart />,
      color: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
    },
    {
      title: 'Excellence',
      description: 'We strive for perfection in every feature and user experience',
      icon: <FaAward />,
      color: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
    },
    {
      title: 'Transparency',
      description: 'Clear pricing, honest results, and open communication with our users',
      icon: <FaShieldAlt />,
      color: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
    },
    {
      title: 'Collaboration',
      description: 'We believe in working together with our users to improve our platform',
      icon: <FaHandshake />,
      color: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
    },
    {
      title: 'Impact',
      description: 'We measure success by the careers we help transform',
      icon: <FaBullseye />,
      color: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
    }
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
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">Profilex</span>
              </h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
                <span className="text-gray-700">Revolutionizing</span>
                <div className="flex items-center gap-2">
                  <FaRocket className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                    Career Growth
                  </span>
                  <FaRocket className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                </div>
              </div>
              
              <div className="max-w-4xl mx-auto">
                <div className="text-lg md:text-xl text-gray-700 text-center leading-relaxed bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/30 p-8 rounded-2xl border border-gray-200 shadow-sm">
                  We're on a mission to democratize career advancement through 
                  <span className="font-semibold text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 to-[#6d91f4]/10 px-2 py-1 rounded ml-2">AI-powered resume analysis</span>. 
                  Founded by former tech leaders from Google, Microsoft, and LinkedIn, we combine 
                  cutting-edge artificial intelligence with deep understanding of the hiring process 
                  to help professionals worldwide land their dream jobs.
                </div>
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                    <FaBullseye className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  To empower every professional with AI-driven insights that level the playing field 
                  in job hunting. We believe that everyone deserves access to tools that help them 
                  showcase their true potential and accelerate their career growth.
                </p>
              </div>

              <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                    <FaLightbulb className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  To become the global standard for AI-powered career advancement, helping 
                  100 million professionals worldwide achieve their career goals by 2030. 
                  We envision a world where AI helps eliminate bias and creates equal 
                  opportunities for all job seekers.
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">50K+</div>
                <div className="text-gray-600 font-medium mt-2">Professionals Helped</div>
              </div>
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">95%</div>
                <div className="text-gray-600 font-medium mt-2">Success Rate</div>
              </div>
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">50+</div>
                <div className="text-gray-600 font-medium mt-2">Countries</div>
              </div>
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">4.9★</div>
                <div className="text-gray-600 font-medium mt-2">User Rating</div>
              </div>
            </div>
          </div>

          {/* Our Story Timeline */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From startup to industry leader in AI career advancement
              </p>
            </div>

            <div id="milestones-section" className="relative">
              {/* Timeline line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] transform -translate-x-1/2"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} ${milestonesInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {/* Year */}
                    <div className="lg:w-1/2 flex justify-center lg:justify-end mb-6 lg:mb-0">
                      <div className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white px-6 py-3 rounded-full font-bold text-xl shadow-lg">
                        {milestone.year}
                      </div>
                    </div>
                    
                    {/* Milestone Card */}
                    <div className="lg:w-1/2 lg:px-8">
                      <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                            <div className="text-white">
                              {milestone.icon}
                            </div>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900">{milestone.title}</h3>
                        </div>
                        <p className="text-gray-700">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Our Values */}
          <div id="values-section" className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform ${valuesInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex justify-center mb-6">
                    <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${value.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                      <div className="text-white text-2xl">
                        {value.icon}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div id="team-section" className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Meet Our Leadership
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experts from top tech companies dedicated to your success
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={member.id}
                  className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform ${teamInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border border-gray-200 hover:border-[#5d81e4]/30 group hover:-translate-y-2 overflow-hidden`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Avatar */}
                  <div className="p-8 text-center">
                    <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${member.avatarColor} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <div className="text-white text-3xl">
                        {member.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-[#5d81e4] font-medium mb-4">{member.role}</p>
                    
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                      {member.bio}
                    </p>
                    
                    {/* Expertise Tags */}
                    <div className="flex flex-wrap justify-center gap-2">
                      {member.expertise.map((skill, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] rounded-full border border-[#5d81e4]/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="border-t border-gray-200 p-4 bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10">
                    <div className="flex justify-center gap-4">
                      <button className="w-10 h-10 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center text-white hover:scale-110 transition-transform duration-300">
                        <FaLinkedin className="w-5 h-5" />
                      </button>
                      <button className="w-10 h-10 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center text-white hover:scale-110 transition-transform duration-300">
                        <FaTwitter className="w-5 h-5" />
                      </button>
                      <button className="w-10 h-10 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center text-white hover:scale-110 transition-transform duration-300">
                        <FaGithub className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <div className="bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 p-8 rounded-2xl border border-[#5d81e4]/20">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Our Team</h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  We're always looking for talented individuals passionate about AI and career development.
                </p>
                <button className="group bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 mx-auto shadow-lg hover:shadow-xl">
                  <FaUsers className="w-5 h-5" />
                  View Open Positions
                  <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] rounded-3xl p-12 shadow-xl border border-white/30">
            <div className="text-center text-white">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
                <FaQuoteLeft className="w-5 h-5 text-white" />
                <span className="font-semibold text-white">Join Our Mission</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Transform Careers Together?
              </h2>
              
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Join thousands of professionals who trust us with their career growth. 
                Experience the power of AI-driven resume analysis today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="group bg-white text-[#5d81e4] hover:bg-gray-100 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3">
                  <FaPlayCircle className="w-5 h-5 group-hover:animate-pulse" />
                  Start Free Trial
                </button>
                <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
                  <FaHandshake className="w-5 h-5" />
                  Contact Us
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
    <Footer />
    </>
  );
}