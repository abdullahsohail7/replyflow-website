'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Integrations', 'API', 'Changelog'],
    Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Partners'],
    Resources: ['Help Center', 'Documentation', 'Guides', 'Community', 'Status'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Security', 'Cookie Policy', 'GDPR'],
  };

  const socialLinks = [
    { name: 'Twitter', icon: '𝕏' },
    { name: 'LinkedIn', icon: 'in' },
    { name: 'GitHub', icon: '⚡' },
    { name: 'YouTube', icon: '▶' },
  ];

  return (
    <footer className="py-20 px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <span className="text-3xl font-bold tracking-tight">
                <span className="gradient-text">Repl</span>
                <span className="text-[#111111]">AI</span>
              </span>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              AI-powered Google review reply automation for modern businesses.
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-white/80 transition-all"
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-accent-purple transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-500">
              © 2024 ReplAI. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-accent-purple transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-accent-purple transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-accent-purple transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
