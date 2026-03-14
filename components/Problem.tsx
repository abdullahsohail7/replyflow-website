'use client';

import { motion } from 'framer-motion';

export default function Problem() {
  const problems = [
    {
      icon: '⏰',
      title: 'Owners Too Busy',
      description: 'Business owners juggle too many tasks to reply to every review.',
    },
    {
      icon: '😞',
      title: 'Negative Reviews Ignored',
      description: 'Unaddressed negative reviews damage your online reputation.',
    },
    {
      icon: '🐌',
      title: 'Slow Responses',
      description: 'Delayed responses make customers feel unvalued and hurt rankings.',
    },
    {
      icon: '🏢',
      title: 'Multi-Location Chaos',
      description: 'Agencies managing hundreds of locations struggle to keep up.',
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 text-balance">
            Businesses Receive Reviews —{' '}
            <span className="gradient-text">But Rarely Reply</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Without a system in place, reviews pile up and opportunities are lost.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 hover:shadow-xl hover:border-gray-300 transition-all"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{problem.title}</h3>
              <p className="text-gray-600 leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
