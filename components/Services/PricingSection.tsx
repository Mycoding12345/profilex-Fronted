"use client";

import React, { useState } from 'react';
import { 
  FaCheck, 
  FaTimes, 
  FaCrown,
  FaGem,
  FaAward,
  FaCheckCircle
} from 'react-icons/fa';

const plans = [
  {
    name: 'Free',
    price: '0',
    period: 'forever',
    description: 'Basic resume analysis for starters',
    icon: <FaCheckCircle className="w-8 h-8" />,
    features: [
      'Single resume analysis',
      'Basic ATS check',
      'Keyword suggestions',
      '3-day result access',
      { text: 'Priority support', available: false },
      { text: 'Unlimited analyses', available: false },
      { text: 'Job matching', available: false },
      { text: 'Export to PDF', available: false }
    ],
    buttonText: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '9.99',
    period: '/month',
    description: 'For serious job seekers',
    icon: <FaGem className="w-8 h-8" />,
    features: [
      '5 resume analyses per month',
      'Advanced ATS scoring',
      'Keyword optimization',
      '30-day result access',
      'Priority email support',
      'Job description matching',
      'Export to multiple formats',
      { text: 'AI rewrite suggestions', available: false }
    ],
    buttonText: 'Go Pro',
    popular: true,
  },
  {
    name: 'Premium',
    price: '24.99',
    period: '/month',
    description: 'Complete career toolkit',
    icon: <FaCrown className="w-8 h-8" />,
    features: [
      'Unlimited resume analyses',
      'Premium ATS optimization',
      'Real-time keyword analysis',
      'Lifetime result access',
      '24/7 priority support',
      'Advanced job matching',
      'All export formats',
      'AI-powered rewrite'
    ],
    buttonText: 'Go Premium',
    popular: false,
  }
];

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Choose the plan that fits your career goals
        </p>
        
        {/* Billing Toggle - MATCHING YOUR THEME */}
        <div className="inline-flex items-center bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-full p-1 mt-8 border border-[#5d81e4]/20">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${billingCycle === 'monthly' ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white shadow-lg' : 'text-gray-600 hover:text-[#5d81e4]'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${billingCycle === 'yearly' ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white shadow-lg' : 'text-gray-600 hover:text-[#5d81e4]'}`}
          >
            Yearly <span className="text-[#52c41a] text-sm ml-1">(Save 20%)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${plan.popular ? 'border-[#5d81e4] ring-2 ring-[#5d81e4]/20' : 'border-gray-200'} hover:border-[#5d81e4]/50 hover:-translate-y-2`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2 whitespace-nowrap">
                  <FaAward className="w-4 h-4" />
                  MOST POPULAR
                </span>
              </div>
            )}
            
            <div className="text-center mb-8">
              <div className="inline-flex p-3 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white mb-4">
                {plan.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-6 text-sm">{plan.description}</p>
              
              <div className="flex items-center justify-center mb-6">
                <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                <span className="text-gray-600 ml-2 text-lg">{plan.period}</span>
              </div>
              
              <button className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${plan.popular ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] shadow-lg hover:shadow-xl hover:scale-[1.02]' : 'bg-gradient-to-r from-gray-100 to-gray-50 text-gray-900 hover:bg-gray-200 border border-gray-300 hover:border-[#5d81e4]/30'}`}>
                {plan.buttonText}
              </button>
            </div>
            
            <div className="border-t border-gray-300/30 pt-8">
              <h4 className="font-semibold text-gray-900 mb-6 text-lg">What's included:</h4>
              <ul className="space-y-3">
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
                      <span className={`${isAvailable ? 'text-gray-900' : 'text-gray-400'}`}>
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
  );
};

export default PricingSection;