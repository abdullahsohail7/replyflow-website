'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold tracking-tight">
              <span className="gradient-text">Repl</span>
              <span className="text-[#111111]">AI</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm font-medium hover:text-accent-purple transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium hover:text-accent-purple transition-colors">
              Pricing
            </a>
            <a href="#integrations" className="text-sm font-medium hover:text-accent-purple transition-colors">
              Integrations
            </a>
            <a href="#faq" className="text-sm font-medium hover:text-accent-purple transition-colors">
              FAQ
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <button className="px-6 py-2.5 border-2 border-[#111111] bg-white text-[#111111] rounded-full text-sm font-medium hover:bg-gray-50 hover:scale-105 transition-all">
              Sign In
            </button>
            <button className="px-6 py-2.5 bg-[#111111] text-white rounded-full text-sm font-medium hover:bg-[#222222] transition-all hover:scale-105">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
