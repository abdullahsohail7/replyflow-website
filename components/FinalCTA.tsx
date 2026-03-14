'use client';

import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/5 via-accent-coral/5 to-accent-teal/5" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-6xl lg:text-7xl font-bold mb-8 text-balance">
            Start Replying to Every Review{' '}
            <span className="gradient-text">Automatically</span>
          </h2>

          <p className="text-2xl text-gray-600 mb-12 text-balance max-w-3xl mx-auto">
            Join 9,000+ businesses using AI to improve their reputation and save time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="px-10 py-5 bg-[#111111] text-white rounded-full text-lg font-semibold hover:bg-[#222222] transition-all hover:scale-105 shadow-2xl">
              Start Free Trial
            </button>
            <button className="px-10 py-5 border-2 border-[#111111] bg-white text-[#111111] rounded-full text-lg font-semibold hover:bg-gray-50 hover:scale-105 transition-all group">
              Book a Demo
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500"
          >
            <div className="flex items-center gap-2">
              <span className="text-accent-teal text-lg">✓</span>
              14-day free trial
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent-teal text-lg">✓</span>
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent-teal text-lg">✓</span>
              Cancel anytime
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
