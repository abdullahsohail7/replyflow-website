'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full glass mb-8"
          >
            <span className="w-2 h-2 bg-accent-teal rounded-full mr-2 animate-pulse" />
            <span className="text-sm font-medium">AI-Powered Review Management</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-7xl font-bold leading-tight mb-6 text-balance"
          >
            Turn Every Google Review Into a{' '}
            <span className="gradient-text">Professional Response</span> — Automatically
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mb-10 text-balance max-w-2xl mx-auto"
          >
            ReplyFlow uses AI to read, understand, and respond to Google reviews in seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="px-8 py-4 bg-[#111111] text-white rounded-full text-base font-semibold hover:bg-[#222222] transition-all hover:scale-105 shadow-lg">
              Start Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-[#111111] bg-white text-[#111111] rounded-full text-base font-semibold hover:bg-gray-50 hover:scale-105 transition-all group">
              Watch Demo
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
            </button>
          </motion.div>
        </div>

        {/* Interactive Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-6xl mx-auto"
        >
          {/* Dashboard Container */}
          <div className="glass rounded-3xl p-8 shadow-2xl border border-white/30">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 rounded-full bg-accent-coral" />
                <div className="w-3 h-3 rounded-full bg-accent-purple" />
                <div className="w-3 h-3 rounded-full bg-accent-teal" />
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <div className="w-2 h-2 bg-accent-teal rounded-full animate-pulse" />
                Live Dashboard
              </div>
            </div>

            {/* Review Cards */}
            <div className="space-y-4">
              {/* Review 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-purple to-accent-coral" />
                    <div>
                      <div className="font-semibold">Sarah Johnson</div>
                      <div className="text-sm text-gray-500">★★★★★ • 2 minutes ago</div>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-accent-teal/10 text-accent-teal text-xs font-medium rounded-full">
                    Positive
                  </span>
                </div>
                <p className="text-gray-700 mb-4">
                  "Amazing service! The food was delicious and the staff was incredibly friendly."
                </p>
                <div className="bg-gray-50 rounded-xl p-4 border-l-4 border-accent-purple">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-accent-purple uppercase tracking-wide">
                      AI Generated Reply
                    </span>
                    <div className="flex items-center space-x-2">
                      <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 bg-accent-purple rounded-full"
                      />
                      <span className="text-xs text-gray-500">Processing...</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">
                    Thank you so much, Sarah! We're thrilled you enjoyed your experience. Our team works hard to ensure every visit is memorable. We look forward to serving you again soon! 🙏
                  </p>
                </div>
                <div className="flex items-center space-x-3 mt-4">
                  <button className="px-4 py-2 bg-accent-purple text-white rounded-lg text-sm font-medium hover:bg-accent-purple/90 transition-all">
                    Approve & Post
                  </button>
                  <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all">
                    Edit Reply
                  </button>
                </div>
              </motion.div>

              {/* Review 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 opacity-60"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-coral to-accent-teal" />
                    <div>
                      <div className="font-semibold">Mike Chen</div>
                      <div className="text-sm text-gray-500">★★★ • 15 minutes ago</div>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                    Neutral
                  </span>
                </div>
                <p className="text-gray-700">
                  "Good food but had to wait a bit longer than expected..."
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
