'use client';

import { motion } from 'framer-motion';

export default function Comparison() {
  const comparisons = [
    {
      feature: 'Response Time',
      manual: '2-3 days',
      agency: '24-48 hours',
      replyflow: '2.5 seconds',
    },
    {
      feature: 'Cost per Month',
      manual: 'Your time + stress',
      agency: '$500 - $2,000',
      replyflow: 'From $19',
    },
    {
      feature: 'Response Rate',
      manual: '20-40%',
      agency: '60-80%',
      replyflow: '100%',
    },
    {
      feature: 'Brand Voice Consistency',
      manual: 'Varies',
      agency: 'Depends on writer',
      replyflow: 'Always consistent',
    },
    {
      feature: 'Available 24/7',
      manual: '✗',
      agency: '✗',
      replyflow: '✓',
    },
    {
      feature: 'Scalability',
      manual: 'Very limited',
      agency: 'Limited',
      replyflow: 'Unlimited',
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 text-balance">
            Why <span className="gradient-text">ReplyFlow</span> Wins
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            See how ReplyFlow compares to traditional solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl overflow-hidden shadow-lg"
        >
          {/* Table Header */}
          <div className="grid grid-cols-4 gap-4 p-6 bg-gradient-to-r from-accent-purple/10 via-accent-coral/10 to-accent-teal/10 border-b border-gray-100">
            <div className="font-semibold text-gray-500">Feature</div>
            <div className="font-semibold text-center">Manual Replies</div>
            <div className="font-semibold text-center">Hiring Agency</div>
            <div className="font-semibold text-center gradient-text">ReplyFlow AI</div>
          </div>

          {/* Table Rows */}
          {comparisons.map((row, index) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`grid grid-cols-4 gap-4 p-6 ${
                index !== comparisons.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className="font-medium">{row.feature}</div>
              <div className="text-center text-sm text-gray-600">{row.manual}</div>
              <div className="text-center text-sm text-gray-600">{row.agency}</div>
              <div className="text-center text-sm font-semibold text-accent-purple">
                {row.replyflow}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            Join thousands of businesses already using ReplyFlow
          </p>
          <button className="px-8 py-4 bg-[#111111] text-white rounded-full text-base font-semibold hover:bg-[#222222] transition-all hover:scale-105 shadow-lg">
            Start Your Free Trial
          </button>
        </motion.div>
      </div>
    </section>
  );
}
