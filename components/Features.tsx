'use client';

import { motion } from 'framer-motion';

export default function Features() {
  const features = [
    {
      icon: '🤖',
      title: 'AI Reply Generation',
      description: 'Intelligent responses that match your brand voice and address customer concerns authentically.',
      gradient: 'from-accent-purple to-accent-coral',
    },
    {
      icon: '🎯',
      title: 'Sentiment Detection',
      description: 'Advanced AI analyzes review tone and context to craft appropriate, empathetic responses.',
      gradient: 'from-accent-coral to-accent-teal',
    },
    {
      icon: '🎨',
      title: 'Brand Voice Customization',
      description: 'Train the AI to match your unique tone, style, and brand personality perfectly.',
      gradient: 'from-accent-teal to-accent-purple',
    },
    {
      icon: '📊',
      title: 'Multi-Location Dashboard',
      description: 'Manage reviews across all your business locations from a single, powerful interface.',
      gradient: 'from-accent-purple to-accent-coral',
    },
    {
      icon: '⚡',
      title: 'Auto Reply Mode',
      description: 'Set it and forget it. Let AI handle responses automatically while you focus on your business.',
      gradient: 'from-accent-coral to-accent-teal',
    },
    {
      icon: '🚨',
      title: 'Negative Review Alerts',
      description: 'Get instant notifications for negative reviews so you can address issues immediately.',
      gradient: 'from-accent-teal to-accent-purple',
    },
  ];

  return (
    <section id="features" className="py-24 px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 text-balance">
            Everything You Need to{' '}
            <span className="gradient-text">Manage Reviews</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Powerful features designed for businesses that care about their reputation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              {/* Card */}
              <div className="h-full glass rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-3xl mb-6 shadow-lg`}
                >
                  {feature.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-accent-purple transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect Border */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
