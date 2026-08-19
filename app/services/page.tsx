"use client";

import { useState, useEffect } from 'react';
import ServicesHero from '@/components/Services/ServicesHero';
import ServicesFeatures from '@/components/Services/ServicesFeatures';
import HowItWorks from '@/components/Services/HowItWorks';
import PricingSection from '@/components/Services/PricingSection';
import Testimonials from '@/components/Services/Testimonials';
import CTASection from '@/components/Services/CTASection';
import Navbar from '@/components/dashboard/Navbar';
import Footer from '@/components/Footer/Footer';

export default function ServicesPage() {
  const [featuresInView, setFeaturesInView] = useState(false);
  const [howItWorksInView, setHowItWorksInView] = useState(false);
  const [testimonialsInView, setTestimonialsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'features-section') {
              setFeaturesInView(true);
            } else if (entry.target.id === 'how-it-works-section') {
              setHowItWorksInView(true);
            } else if (entry.target.id === 'testimonials-section') {
              setTestimonialsInView(true);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const featuresSection = document.getElementById('features-section');
    const howItWorksSection = document.getElementById('how-it-works-section');
    const testimonialsSection = document.getElementById('testimonials-section');
    
    if (featuresSection) observer.observe(featuresSection);
    if (howItWorksSection) observer.observe(howItWorksSection);
    if (testimonialsSection) observer.observe(testimonialsSection);

    return () => {
      if (featuresSection) observer.unobserve(featuresSection);
      if (howItWorksSection) observer.unobserve(howItWorksSection);
      if (testimonialsSection) observer.unobserve(testimonialsSection);
    };
  }, []);

  return (
    <>
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Background elements - EXACT SAME AS HOME PAGE */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/5 to-[#7da1ff]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-[#3a5ec4]/10 via-[#4a6fd8]/5 to-[#5d81e4]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-r from-[#4a6fd8]/10 via-[#5d81e4]/5 to-[#6d91f4]/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* ServicesHero has its own background */}
          <ServicesHero />
          
          {/* Other sections with white cards like Home page */}
          <div id="features-section">
            <ServicesFeatures featuresInView={featuresInView} />
          </div>
          
          <div id="how-it-works-section">
            <HowItWorks howItWorksInView={howItWorksInView} />
          </div>
          
          <PricingSection />
          
          <div id="testimonials-section">
            <Testimonials testimonialsInView={testimonialsInView} />
          </div>
          
          <CTASection />
        </div>
      </div>


      <style jsx>{`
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