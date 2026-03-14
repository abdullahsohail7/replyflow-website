'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ProductDemo() {
  const [activeTab, setActiveTab] = useState('all');

  const reviews = [
    {
      id: 1,
      customer: 'Emma Rodriguez',
      rating: 5,
      sentiment: 'Positive',
      text: 'Absolutely loved the experience! The attention to detail was incredible.',
      reply: 'Thank you so much, Emma! We\'re delighted you noticed our attention to detail. Your feedback means the world to us! 💙',
      time: '5 min ago',
      status: 'pending',
      color: 'teal',
    },
    {
      id: 2,
      customer: 'David Park',
      rating: 2,
      sentiment: 'Negative',
      text: 'Service was slower than expected. Waited 20 minutes.',
      reply: 'We sincerely apologize for the wait, David. This isn\'t the experience we want to provide. We\'re addressing this with our team and would love the opportunity to make it right. Please reach out to us directly.',
      time: '12 min ago',
      status: 'approved',
      color: 'coral',
    },
    {
      id: 3,
      customer: 'Lisa Anderson',
      rating: 4,
      sentiment: 'Positive',
      text: 'Great value for money. Will definitely come back!',
      reply: 'Thanks for the wonderful review, Lisa! We look forward to welcoming you back soon! 🙏',
      time: '1 hour ago',
      status: 'posted',
      color: 'purple',
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 text-balance">
            A Dashboard Built for{' '}
            <span className="gradient-text">Speed & Control</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Monitor, manage, and reply to all your reviews from one beautiful interface.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-8 shadow-2xl border border-white/30 max-w-6xl mx-auto"
        >
          {/* Dashboard Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
            <div>
              <h3 className="text-2xl font-bold mb-2">Review Dashboard</h3>
              <p className="text-gray-500 text-sm">Manage all your customer reviews in one place</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="glass px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold text-accent-teal">487</div>
                <div className="text-xs text-gray-500">Total Reviews</div>
              </div>
              <div className="glass px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold text-accent-purple">4.8</div>
                <div className="text-xs text-gray-500">Avg Rating</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto">
            {['all', 'pending', 'approved', 'posted'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-[#111111] text-white'
                    : 'glass hover:bg-white/80'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Review Feed */}
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all"
              >
                {/* Review Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-accent-${review.color} to-accent-coral flex-shrink-0`} />
                    <div>
                      <div className="font-semibold">{review.customer}</div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                        <span>•</span>
                        <span>{review.time}</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      review.sentiment === 'Positive'
                        ? 'bg-accent-teal/10 text-accent-teal'
                        : 'bg-accent-coral/10 text-accent-coral'
                    }`}
                  >
                    {review.sentiment}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mb-4">{review.text}</p>

                {/* AI Reply */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border-l-4 border-accent-purple mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-accent-purple uppercase tracking-wide">
                      AI Generated Reply
                    </span>
                    {review.status === 'pending' && (
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-2 h-2 bg-accent-purple rounded-full"
                        />
                        <span className="text-xs text-gray-500">Ready</span>
                      </div>
                    )}
                    {review.status === 'posted' && (
                      <span className="text-xs text-accent-teal">✓ Posted</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-700">{review.reply}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  {review.status === 'pending' && (
                    <>
                      <button className="px-4 py-2 bg-accent-purple text-white rounded-lg text-sm font-medium hover:bg-accent-purple/90 transition-all">
                        Approve & Post
                      </button>
                      <button className="px-4 py-2 glass rounded-lg text-sm font-medium hover:bg-white/80 transition-all">
                        Edit Reply
                      </button>
                    </>
                  )}
                  {review.status === 'posted' && (
                    <div className="text-sm text-gray-500">Posted to Google Business Profile</div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500"
          >
            <div>Showing 3 of 487 reviews</div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent-teal rounded-full animate-pulse" />
              Auto-reply enabled
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
