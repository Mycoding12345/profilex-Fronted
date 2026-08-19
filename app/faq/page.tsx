"use client";

import Navbar from '@/components/dashboard/Navbar';
import Footer from '@/components/Footer/Footer';
import { useState, useEffect } from 'react';
import { 
  FaRobot,
  FaCheckCircle,
  FaQuestionCircle,
  FaChevronDown,
  FaChevronUp,
  FaFileAlt,
  FaLock,
  FaClock,
  FaUsers,
  FaCreditCard,
  FaSync,
  FaShieldAlt,
  FaBrain,
  FaChartLine,
  FaMagic,
  FaBolt,
  FaMobileAlt,
  FaCog
} from 'react-icons/fa';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  icon: React.ReactNode;
}

export default function FAQPage() {
  const [openItem, setOpenItem] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [faqInView, setFaqInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setFaqInView(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    const faqSection = document.getElementById('faq-section');
    if (faqSection) observer.observe(faqSection);

    return () => {
      if (faqSection) observer.unobserve(faqSection);
    };
  }, []);

  const categories = [
    { id: 'all', name: 'All Questions', icon: <FaQuestionCircle /> },
    { id: 'general', name: 'General', icon: <FaRobot /> },
    { id: 'features', name: 'Features', icon: <FaBolt /> },
    { id: 'security', name: 'Security', icon: <FaLock /> },
    { id: 'pricing', name: 'Pricing', icon: <FaCreditCard /> },
    { id: 'technical', name: 'Technical', icon: <FaCog /> },
  ];

  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: 'How does the AI resume analysis work?',
      answer: 'Our AI uses advanced machine learning algorithms to analyze your resume against industry standards. It evaluates content, formatting, keywords, ATS compatibility, and provides personalized recommendations to improve your chances of getting noticed by employers.',
      category: 'general',
      icon: <FaBrain />
    },
    {
      id: 2,
      question: 'What file formats do you support for upload?',
      answer: 'We support PDF, DOC, and DOCX file formats. PDF is recommended for best results as it preserves formatting across different devices and systems.',
      category: 'technical',
      icon: <FaFileAlt />
    },
    {
      id: 3,
      question: 'How secure is my resume data?',
      answer: 'Your data security is our top priority. We use bank-level encryption (256-bit SSL), data is stored in secure servers, and we never share your information with third parties. You can delete your data at any time.',
      category: 'security',
      icon: <FaShieldAlt />
    },
    {
      id: 4,
      question: 'What is ATS compatibility?',
      answer: 'ATS (Applicant Tracking System) is software used by 95% of Fortune 500 companies to screen resumes. Our AI checks how well your resume performs in these systems and suggests improvements to increase your chances of getting through automated screening.',
      category: 'features',
      icon: <FaChartLine />
    },
    {
      id: 5,
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. After cancellation, you will continue to have access to your account until the end of your current billing period. No hidden fees or cancellation charges.',
      category: 'pricing',
      icon: <FaSync />
    },
    {
      id: 6,
      question: 'How long does the analysis take?',
      answer: 'Our AI processes resumes in under 30 seconds. You\'ll receive comprehensive analysis results instantly, including scores, suggestions, and actionable insights to improve your resume.',
      category: 'general',
      icon: <FaClock />
    },
    {
      id: 7,
      question: 'What makes your AI different from other resume tools?',
      answer: 'Our AI goes beyond basic keyword matching. It understands context, evaluates experience levels, checks industry-specific requirements, provides detailed improvement suggestions, and gives you a comprehensive score with actionable insights.',
      category: 'features',
      icon: <FaMagic />
    },
    {
      id: 8,
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with our service within the first 30 days, we\'ll provide a full refund, no questions asked.',
      category: 'pricing',
      icon: <FaCreditCard />
    },
    {
      id: 9,
      question: 'Can I analyze multiple resumes?',
      answer: 'With our Free plan, you can analyze one resume. Pro plan allows 5 analyses per month, and Premium offers unlimited analyses. All analyses are stored in your account for future reference.',
      category: 'pricing',
      icon: <FaUsers />
    },
    {
      id: 10,
      question: 'How often should I update my resume analysis?',
      answer: 'We recommend analyzing your resume whenever you apply for a new job, update your skills, or every 3-6 months to ensure it aligns with current market trends and job requirements.',
      category: 'general',
      icon: <FaSync />
    },
    {
      id: 11,
      question: 'Do you provide job matching services?',
      answer: 'Yes! Our Premium plan includes intelligent job matching. We analyze your resume against job descriptions and provide compatibility scores, helping you identify the best opportunities to apply for.',
      category: 'features',
      icon: <FaChartLine />
    },
    {
      id: 12,
      question: 'Is there a mobile app available?',
      answer: 'Our platform is fully responsive and works seamlessly on mobile browsers. We\'re currently developing native mobile apps for iOS and Android, which will be available soon.',
      category: 'technical',
      icon: <FaMobileAlt />
    },
  ];

  const filteredItems = activeCategory === 'all' 
    ? faqItems 
    : faqItems.filter(item => item.category === activeCategory);

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id);
  };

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
                Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">Questions</span>
              </h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
                <span className="text-gray-700">Find Answers</span>
                <div className="flex items-center gap-2">
                  <FaQuestionCircle className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                    About Our Service
                  </span>
                  <FaQuestionCircle className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                </div>
              </div>
              
              <div className="max-w-3xl mx-auto">
                <div className="text-lg md:text-xl text-gray-700 text-center leading-relaxed bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/30 p-8 rounded-2xl border border-gray-200 shadow-sm">
                  Got questions about our AI-powered resume analysis? We've got answers. 
                  Browse through our FAQ to learn more about how we can help 
                  <span className="font-semibold text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 to-[#6d91f4]/10 px-2 py-1 rounded ml-2">transform your career</span>.
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaUsers className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">10K+</div>
                    <div className="text-gray-600 font-medium">Questions Answered</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Our AI helps users daily</p>
              </div>

              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaClock className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">24/7</div>
                    <div className="text-gray-600 font-medium">Support Available</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Get help anytime you need</p>
              </div>

              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mr-4 border border-[#5d81e4]/20">
                    <FaCheckCircle className="w-7 h-7 text-[#5d81e4]" />
                  </div>
                  <div className="text-left">
                    <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">98%</div>
                    <div className="text-gray-600 font-medium">Satisfaction Rate</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Users love our service</p>
              </div>
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Browse by Category
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Find answers organized by topics
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex flex-col items-center justify-center p-6 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 ${activeCategory === category.id 
                    ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white shadow-xl' 
                    : 'bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-700 hover:bg-blue-50 border border-gray-200 hover:border-[#5d81e4]/30'
                  }`}
                >
                  <div className={`mb-3 ${activeCategory === category.id ? 'text-white' : 'text-[#5d81e4]'}`}>
                    {category.icon}
                  </div>
                  <span className="font-medium text-sm text-center">{category.name}</span>
                </button>
              ))}
            </div>

            {/* FAQ Items */}
            <div id="faq-section" className="space-y-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-2xl shadow-lg transition-all duration-500 transform ${faqInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border border-gray-200 hover:border-[#5d81e4]/30 overflow-hidden`}
                  style={{ animationDelay: `${item.id * 0.05}s` }}
                >
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-blue-50/30 transition-colors duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="text-white">
                          {item.icon}
                        </div>
                      </div>
                      <div className="text-left">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.question}</h3>
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] rounded-full border border-[#5d81e4]/20">
                          {categories.find(c => c.id === item.category)?.name}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      {openItem === item.id ? (
                        <FaChevronUp className="w-6 h-6 text-[#5d81e4]" />
                      ) : (
                        <FaChevronDown className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                  </button>
                  
                  {openItem === item.id && (
                    <div className="px-8 pb-6 animate-fade-in">
                      <div className="ml-16 pl-0 md:pl-4 border-l-2 border-[#5d81e4]/30">
                        <p className="text-gray-700 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Still Have Questions? */}
            <div className="mt-16 text-center">
              <div className="bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 p-8 rounded-2xl border border-[#5d81e4]/20">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Can't find the answer you're looking for? Our support team is here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="group relative bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl">
                    <FaQuestionCircle className="w-5 h-5" />
                    Contact Support
                  </button>
                  <button className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-900 border border-gray-300 hover:border-[#5d81e4]/30 px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl">
                    <FaRobot className="w-5 h-5 text-[#5d81e4]" />
                    Chat with AI Assistant
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] rounded-3xl p-12 shadow-xl border border-white/30">
            <div className="text-center text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Join thousands of professionals who have transformed their careers with our AI resume analysis
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="group bg-white text-[#5d81e4] hover:bg-gray-100 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3">
                  <FaCheckCircle className="w-5 h-5 group-hover:animate-pulse" />
                  Start Free Analysis
                </button>
                <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
                  <FaQuestionCircle className="w-5 h-5" />
                  More Questions?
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

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
    </>
  );
}