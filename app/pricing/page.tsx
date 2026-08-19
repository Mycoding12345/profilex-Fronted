"use client";

import Navbar from '@/components/dashboard/Navbar';
import Footer from '@/components/Footer/Footer';
import { useState, useEffect } from 'react';
import { 
  FaRobot,
  FaCheckCircle,
  FaDollarSign,
  FaCrown,
  FaGem,
  FaStar,
  FaCheck,
  FaTimes,
  FaUsers,
  FaBolt,
  FaShieldAlt,
  FaChartLine,
  FaMagic,
  FaFileAlt,
  FaBullseye,
  FaInfinity,
  FaClock,
  FaHeadset,
  FaArrowRight,
  FaPlayCircle,
  FaQuestionCircle,
  FaMedal,
  FaAward,
  FaTrophy,
  FaCog,
  FaSync,
  FaDownload,
  FaLock
} from 'react-icons/fa';

interface PlanFeature {
  text: string;
  available: boolean;
}

interface PricingPlan {
  id: number;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  period: string;
  icon: React.ReactNode;
  color: string;
  features: (string | PlanFeature)[];
  popular: boolean;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary';
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [plansInView, setPlansInView] = useState(false);
  const [featuresInView, setFeaturesInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'plans-section') {
              setPlansInView(true);
            } else if (entry.target.id === 'features-section') {
              setFeaturesInView(true);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const plansSection = document.getElementById('plans-section');
    const featuresSection = document.getElementById('features-section');
    
    if (plansSection) observer.observe(plansSection);
    if (featuresSection) observer.observe(featuresSection);

    return () => {
      if (plansSection) observer.unobserve(plansSection);
      if (featuresSection) observer.unobserve(featuresSection);
    };
  }, []);

  const pricingPlans: PricingPlan[] = [
    {
      id: 1,
      name: 'Starter',
      description: 'Perfect for trying out our AI analysis',
      monthlyPrice: 0,
      yearlyPrice: 0,
      period: 'forever',
      icon: <FaStar />,
      color: 'from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]',
      features: [
        'Single resume analysis',
        'Basic ATS compatibility check',
        'Keyword suggestions',
        '3-day access to results',
        { text: 'Priority support', available: false },
        { text: 'Unlimited analyses', available: false },
        { text: 'Job description matching', available: false },
        { text: 'Export to PDF/Word', available: false },
        { text: 'AI rewrite suggestions', available: false },
        { text: 'Industry benchmarks', available: false }
      ],
      popular: false,
      buttonText: 'Get Started Free',
      buttonVariant: 'secondary'
    },
    {
      id: 2,
      name: 'Professional',
      description: 'For serious job seekers',
      monthlyPrice: 19.99,
      yearlyPrice: 15.99,
      period: 'per month',
      icon: <FaGem />,
      color: 'from-[#4a6fd8] via-[#5d81e4] to-[#6d91f4]',
      features: [
        '5 resume analyses per month',
        'Advanced ATS scoring',
        'Keyword optimization',
        '30-day result access',
        'Priority email support',
        'Job description matching',
        'Export to multiple formats',
        'AI content suggestions',
        'Basic industry benchmarks',
        { text: 'Unlimited analyses', available: false }
      ],
      popular: true,
      buttonText: 'Go Professional',
      buttonVariant: 'primary'
    },
    {
      id: 3,
      name: 'Premium',
      description: 'Complete career toolkit',
      monthlyPrice: 39.99,
      yearlyPrice: 31.99,
      period: 'per month',
      icon: <FaCrown />,
      color: 'from-[#3a5ec4] via-[#4a6fd8] to-[#5d81e4]',
      features: [
        'Unlimited resume analyses',
        'Premium ATS optimization',
        'Real-time keyword analysis',
        'Lifetime result access',
        '24/7 priority support',
        'Advanced job matching',
        'All export formats',
        'AI-powered rewrite',
        'Detailed industry benchmarks',
        'Career coaching tips'
      ],
      popular: false,
      buttonText: 'Go Premium',
      buttonVariant: 'secondary'
    }
  ];

  const featureComparison = [
    {
      category: 'Analysis Features',
      features: [
        { name: 'Resume Analysis', starter: true, professional: true, premium: true },
        { name: 'ATS Compatibility Check', starter: 'Basic', professional: 'Advanced', premium: 'Premium' },
        { name: 'Keyword Optimization', starter: 'Basic', professional: 'Advanced', premium: 'AI-Powered' },
        { name: 'Content Improvement', starter: false, professional: true, premium: true },
        { name: 'Job Match Scoring', starter: false, professional: true, premium: true },
      ]
    },
    {
      category: 'Support & Access',
      features: [
        { name: 'Analyses per Month', starter: '1', professional: '5', premium: 'Unlimited' },
        { name: 'Result Access Duration', starter: '3 days', professional: '30 days', premium: 'Lifetime' },
        { name: 'Priority Support', starter: false, professional: true, premium: true },
        { name: '24/7 Support', starter: false, professional: false, premium: true },
        { name: 'Export Formats', starter: 'None', professional: 'PDF, Word', premium: 'All Formats' },
      ]
    },
    {
      category: 'Advanced Features',
      features: [
        { name: 'AI Rewrite Suggestions', starter: false, professional: true, premium: true },
        { name: 'Industry Benchmarks', starter: false, professional: 'Basic', premium: 'Detailed' },
        { name: 'Career Coaching', starter: false, professional: false, premium: true },
        { name: 'Multiple Resume Storage', starter: false, professional: true, premium: true },
        { name: 'Cover Letter Analysis', starter: false, professional: false, premium: true },
      ]
    }
  ];

  const calculateYearlySavings = (monthlyPrice: number, yearlyPrice: number) => {
    const monthlyTotal = monthlyPrice * 12;
    const yearlyTotal = yearlyPrice * 12;
    return Math.round(((monthlyTotal - yearlyTotal) / monthlyTotal) * 100);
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
                Simple, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">Transparent</span> Pricing
              </h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
                <span className="text-gray-700">Choose Your</span>
                <div className="flex items-center gap-2">
                  <FaDollarSign className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                    Career Boost
                  </span>
                  <FaDollarSign className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                </div>
              </div>
              
              <div className="max-w-3xl mx-auto">
                <div className="text-lg md:text-xl text-gray-700 text-center leading-relaxed bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/30 p-8 rounded-2xl border border-gray-200 shadow-sm">
                  No hidden fees, no surprises. Choose the plan that fits your career goals and 
                  <span className="font-semibold text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 to-[#6d91f4]/10 px-2 py-1 rounded ml-2">get the job you deserve</span>.
                  All plans include our core AI analysis technology.
                </div>
              </div>
            </div>

            {/* Billing Toggle */}
            <div className="flex flex-col items-center mb-16">
              <div className="inline-flex items-center bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-full p-1 mb-4 border border-[#5d81e4]/20">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${billingCycle === 'monthly' 
                    ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white shadow-lg' 
                    : 'text-gray-600 hover:text-[#5d81e4]'}`}
                >
                  Monthly Billing
                </button>
                <button
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${billingCycle === 'yearly' 
                    ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white shadow-lg' 
                    : 'text-gray-600 hover:text-[#5d81e4]'}`}
                >
                  Yearly Billing
                  <span className="text-[#52c41a] text-sm ml-2">Save 20%</span>
                </button>
              </div>
              <p className="text-gray-600 text-sm">
                Switch between monthly and yearly billing anytime
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">14-day</div>
                <div className="text-gray-600 font-medium mt-2">Free Trial</div>
                <p className="text-sm text-gray-500 mt-2">Try all features risk-free</p>
              </div>
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">30-day</div>
                <div className="text-gray-600 font-medium mt-2">Money Back</div>
                <p className="text-sm text-gray-500 mt-2">100% satisfaction guarantee</p>
              </div>
              <div className="text-center bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-transparent bg-clip-text">24/7</div>
                <div className="text-gray-600 font-medium mt-2">Support</div>
                <p className="text-sm text-gray-500 mt-2">Always here to help</p>
              </div>
            </div>
          </div>

          {/* Pricing Plans */}
          <div id="plans-section" className="mb-16">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Choose Your Plan
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Select the perfect plan for your career journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <div
                  key={plan.id}
                  className={`relative bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform ${plansInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border-2 ${plan.popular ? 'border-[#5d81e4] ring-2 ring-[#5d81e4]/20' : 'border-gray-200'} hover:border-[#5d81e4]/50 hover:-translate-y-2 overflow-visible`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <div className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2 whitespace-nowrap">
                        <FaAward className="w-4 h-4" />
                        MOST POPULAR
                      </div>
                    </div>
                  )}

                  {/* Plan Header */}
                  <div className="p-8 text-center border-b border-gray-200">
                    <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white mb-6">
                      {plan.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    
                    <div className="mb-6">
                      <div className="flex items-center justify-center">
                        <span className="text-5xl font-bold text-gray-900">
                          ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                        </span>
                        <div className="text-left ml-2">
                          <div className="text-gray-600">{plan.period}</div>
                          {plan.monthlyPrice > 0 && billingCycle === 'yearly' && (
                            <div className="text-sm text-[#52c41a] font-medium">
                              Save {calculateYearlySavings(plan.monthlyPrice, plan.yearlyPrice)}%
                            </div>
                          )}
                        </div>
                      </div>
                      {plan.monthlyPrice > 0 && billingCycle === 'yearly' && (
                        <div className="text-sm text-gray-500 mt-2">
                          Billed annually (${plan.yearlyPrice * 12}/year)
                        </div>
                      )}
                    </div>

                    <button className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${plan.buttonVariant === 'primary' 
                      ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] shadow-lg hover:shadow-xl hover:scale-[1.02]' 
                      : 'bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-900 border-2 border-gray-300 hover:border-[#5d81e4] hover:text-[#5d81e4]'
                    }`}>
                      {plan.buttonText}
                    </button>
                  </div>

                  {/* Plan Features */}
                  <div className="p-8">
                    <h4 className="font-semibold text-gray-900 mb-6 text-lg">What's included:</h4>
                    <ul className="space-y-4">
                      {plan.features.map((feature, idx) => {
                        const isAvailable = typeof feature === 'string' || feature.available === true;
                        const text = typeof feature === 'string' ? feature : feature.text;
                        
                        return (
                          <li key={idx} className="flex items-start gap-3">
                            {isAvailable ? (
                              <FaCheck className="w-5 h-5 text-[#52c41a] flex-shrink-0 mt-0.5" />
                            ) : (
                              <FaTimes className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                            )}
                            <span className={`${isAvailable ? 'text-gray-900' : 'text-gray-400 line-through'}`}>
                              {text}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Comparison */}
          <div id="features-section" className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Feature Comparison
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                See how our plans stack up against each other
              </p>
            </div>

            <div className="space-y-8">
              {featureComparison.map((category, categoryIndex) => (
                <div key={categoryIndex} className={`bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-2xl p-8 shadow-lg border border-gray-200 ${featuresInView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                     style={{ animationDelay: `${categoryIndex * 0.2}s` }}>
                  <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                    {category.category}
                  </h3>
                  
                  <div className="space-y-6">
                    {category.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center py-4 border-b border-gray-100 last:border-0">
                        <div className="font-medium text-gray-900">{feature.name}</div>
                        <div className={`text-center p-3 rounded-lg ${feature.starter === true || typeof feature.starter === 'string' 
                          ? 'bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] border border-[#5d81e4]/20' 
                          : 'bg-gray-100 text-gray-400'
                        }`}>
                          {feature.starter === true ? <FaCheck className="w-5 h-5 mx-auto" /> : 
                           feature.starter === false ? <FaTimes className="w-5 h-5 mx-auto" /> : 
                           feature.starter}
                        </div>
                        <div className={`text-center p-3 rounded-lg ${feature.professional === true || typeof feature.professional === 'string' 
                          ? 'bg-gradient-to-r from-[#4a6fd8]/10 via-[#5d81e4]/10 to-[#6d91f4]/10 text-[#4a6fd8] border border-[#4a6fd8]/20' 
                          : 'bg-gray-100 text-gray-400'
                        }`}>
                          {feature.professional === true ? <FaCheck className="w-5 h-5 mx-auto" /> : 
                           feature.professional === false ? <FaTimes className="w-5 h-5 mx-auto" /> : 
                           feature.professional}
                        </div>
                        <div className={`text-center p-3 rounded-lg ${feature.premium === true || typeof feature.premium === 'string' 
                          ? 'bg-gradient-to-r from-[#3a5ec4]/10 via-[#4a6fd8]/10 to-[#5d81e4]/10 text-[#3a5ec4] border border-[#3a5ec4]/20' 
                          : 'bg-gray-100 text-gray-400'
                        }`}>
                          {feature.premium === true ? <FaCheck className="w-5 h-5 mx-auto" /> : 
                           feature.premium === false ? <FaTimes className="w-5 h-5 mx-auto" /> : 
                           feature.premium}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Get answers to common pricing questions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-3">
                    <FaQuestionCircle className="w-5 h-5 text-[#5d81e4]" />
                    Can I switch plans later?
                  </h3>
                  <p className="text-gray-700">
                    Yes! You can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-3">
                    <FaQuestionCircle className="w-5 h-5 text-[#5d81e4]" />
                    Is there a free trial?
                  </h3>
                  <p className="text-gray-700">
                    Yes! All paid plans come with a 14-day free trial. No credit card required to start.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-3">
                    <FaQuestionCircle className="w-5 h-5 text-[#5d81e4]" />
                    What payment methods do you accept?
                  </h3>
                  <p className="text-gray-700">
                    We accept all major credit cards, PayPal, and bank transfers for annual plans.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-3">
                    <FaQuestionCircle className="w-5 h-5 text-[#5d81e4]" />
                    Do you offer refunds?
                  </h3>
                  <p className="text-gray-700">
                    Yes, we offer a 30-day money-back guarantee. If you're not satisfied, we'll refund your payment.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-3">
                    <FaQuestionCircle className="w-5 h-5 text-[#5d81e4]" />
                    Can I cancel anytime?
                  </h3>
                  <p className="text-gray-700">
                    Absolutely. You can cancel your subscription at any time, and you'll continue to have access until the end of your billing period.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-3">
                    <FaQuestionCircle className="w-5 h-5 text-[#5d81e4]" />
                    Is my data secure?
                  </h3>
                  <p className="text-gray-700">
                    Yes! We use bank-level encryption and never share your data. You can delete your data at any time.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] rounded-3xl p-12 shadow-xl border border-white/30">
            <div className="text-center text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Transform Your Career?
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                  <FaCheckCircle className="w-8 h-8 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">14-Day Free Trial</h3>
                  <p className="text-white/90 text-sm">No credit card required</p>
                </div>
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                  <FaShieldAlt className="w-8 h-8 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">30-Day Guarantee</h3>
                  <p className="text-white/90 text-sm">100% satisfaction or money back</p>
                </div>
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                  <FaHeadset className="w-8 h-8 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">24/7 Support</h3>
                  <p className="text-white/90 text-sm">Always here to help</p>
                </div>
              </div>
              
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Join thousands of professionals who trust us with their career growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="group bg-white text-[#5d81e4] hover:bg-gray-100 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3">
                  <FaPlayCircle className="w-5 h-5 group-hover:animate-pulse" />
                  Start 14-Day Free Trial
                </button>
                <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
                  <FaQuestionCircle className="w-5 h-5" />
                  Contact Sales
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