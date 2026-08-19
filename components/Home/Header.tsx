// components/Header.tsx
"use client";

import { useState } from "react";

export default function Header() {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    // Add your theme toggle logic here
  };

  return (
    <header className="w-full px-[30px] bg-[#fff] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold">
              <span className="text-[#5d81e4]">P</span>
              <span className="text-[#333333]">rofilex</span>
              <span className="text-[#52c41a]">.</span>
            </a>
          </div>

          {/* Navigation */}
          {/* <nav className="hidden md:flex items-center space-x-8"> */}
            {/* <a
              href="/"
              className="text-[#333] hover:text-gray-300 transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="/pricing"
              className="text-[#333] hover:text-gray-300 transition-colors font-medium"
            >
              Pricing
            </a>
            <a
              href="/faqs"
              className="text-[#333] hover:text-gray-300 transition-colors font-medium"
            >
              FAQs
            </a> */}
          {/* </nav> */}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Login Button */}
            <a
              href="/auth/login"
              className="text-[#333] hover:text-gray-300 transition-colors font-medium"
            >
              Log in
            </a>

            {/* Sign Up Button */}
            <a
              href="/auth/signup"
              className="bg-[#5d81e4] hover:bg-[#5d81e4]/80 text-white px-5 py-2 rounded-full font-medium transition-colors"
            >
              Sign up
            </a>

          </div>
        </div>
      </div>
    </header>
  );
}
