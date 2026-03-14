'use client';

import { motion } from 'framer-motion';

export default function Solution() {
  const steps = [
    {
      number: '01',
      title: 'New Review Detected',
      description: 'ReplyFlow monitors your Google Business Profile 24/7 for new reviews.',
      color: 'from-accent-purple to-accent-coral',
    },
    {
      number: '02',
      title: 'AI Analyzes Sentiment',
      description: 'Our AI instantly understands context, tone, and customer emotion.',
      color: 'from-accent-coral to-accent-teal',
    },
    {
      number: '03',
      title: 'Professional Reply Generated',
      description: 'A personalized response is crafted in your brand voice within seconds.',
      color: 'from-accent-teal to-accent-purple',
    },
    {
      number: '04',
      title: 'Auto-Post or Approve',
      description: 'Choose to approve replies manually or let AI handle everything automatically.',
      color: 'from-accent-purple to-accent-coral',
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
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-6 text-balance">
            <span className="gradient-text">AI That Handles</span> Your Reviews
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            From detection to response, fully automated in seconds.
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Step Number Circle */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <span className="text-white font-bold text-lg">{step.number}</span>
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 text-2xl text-gray-300">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Visual Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 glass rounded-3xl p-8 max-w-4xl mx-auto shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="text-center flex-1">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-purple to-accent-coral mx-auto mb-3" />
              <div className="text-sm font-medium">Review</div>
            </div>
            <div className="flex-shrink-0 text-2xl text-gray-300">→</div>
            <div className="text-center flex-1">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-coral to-accent-teal mx-auto mb-3 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="text-2xl"
                >
                  ⚡
                </motion.div>
              </div>
              <div className="text-sm font-medium">AI Processing</div>
            </div>
            <div className="flex-shrink-0 text-2xl text-gray-300">→</div>
            <div className="text-center flex-1">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-teal to-accent-purple mx-auto mb-3" />
              <div className="text-sm font-medium">Response</div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent-teal/10 text-accent-teal text-sm font-medium">
              <span className="w-2 h-2 bg-accent-teal rounded-full mr-2 animate-pulse" />
              Average processing time: 2.5 seconds
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
