'use client';

import { motion } from 'framer-motion';

export default function Benefits() {
  const benefits = [
    {
      title: 'Save Hours Every Week',
      description: 'Stop manually crafting replies. Let AI handle the heavy lifting while you focus on growing your business.',
      icon: '⏱️',
      stat: '15+ hours',
      statLabel: 'saved per week',
    },
    {
      title: 'Improve Your Reputation',
      description: 'Consistent, professional responses boost your Google ranking and build customer trust.',
      icon: '⭐',
      stat: '4.8★',
      statLabel: 'average rating',
    },
    {
      title: 'Never Miss a Review',
      description: 'Instant notifications and automated responses ensure every customer feels heard.',
      icon: '🔔',
      stat: '100%',
      statLabel: 'response rate',
    },
    {
      title: 'Scale Effortlessly',
      description: 'Whether you have 1 location or 100, manage everything from a single dashboard.',
      icon: '📈',
      stat: '500+',
      statLabel: 'locations managed',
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
            Built to Make Your Life{' '}
            <span className="gradient-text">Easier</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Real benefits that transform how you manage customer reviews.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-8 shadow-md hover:shadow-xl transition-all group"
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className="text-5xl flex-shrink-0">{benefit.icon}</div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-3 group-hover:text-accent-purple transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {benefit.description}
                  </p>

                  {/* Stat */}
                  <div className="inline-flex items-baseline gap-2">
                    <span className="text-3xl font-bold gradient-text">
                      {benefit.stat}
                    </span>
                    <span className="text-sm text-gray-500">
                      {benefit.statLabel}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
