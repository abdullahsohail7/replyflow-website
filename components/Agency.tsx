'use client';

import { motion } from 'framer-motion';

export default function Agency() {
  const features = [
    {
      icon: '🏢',
      title: 'Multi-Client Management',
      description: 'Handle hundreds of client accounts from one centralized dashboard.',
    },
    {
      icon: '🎨',
      title: 'White Label Solution',
      description: 'Brand the platform as your own and offer premium services to clients.',
    },
    {
      icon: '📊',
      title: 'Advanced Analytics',
      description: 'Generate comprehensive reports to show clients the impact of your work.',
    },
    {
      icon: '👥',
      title: 'Team Collaboration',
      description: 'Assign team members to specific clients with role-based permissions.',
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full glass mb-6">
              <span className="text-sm font-medium">For Marketing Agencies</span>
            </div>

            <h2 className="text-5xl font-bold mb-6 text-balance">
              Built for{' '}
              <span className="gradient-text">Marketing Agencies</span>
            </h2>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Manage review responses for all your clients from a single powerful platform.
              Scale your agency services without scaling your workload.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/50 transition-colors"
                >
                  <div className="text-3xl flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8"
            >
              <button className="px-8 py-4 bg-[#111111] text-white rounded-full text-base font-semibold hover:bg-[#222222] transition-all hover:scale-105 shadow-lg">
                Request Agency Demo
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="glass rounded-3xl p-8 shadow-2xl">
              <div className="mb-6">
                <div className="text-sm font-medium text-gray-500 mb-4">Client Overview</div>
                <div className="space-y-3">
                  {[
                    { name: 'Bella Vista Restaurant', reviews: 124, rating: 4.8, color: 'purple' },
                    { name: 'Summit Dental Care', reviews: 89, rating: 4.9, color: 'coral' },
                    { name: 'Skyline Hotel Group', reviews: 456, rating: 4.7, color: 'teal' },
                  ].map((client, index) => (
                    <motion.div
                      key={client.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white rounded-xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-accent-${client.color} to-accent-coral flex-shrink-0`} />
                          <div>
                            <div className="font-semibold text-sm">{client.name}</div>
                            <div className="text-xs text-gray-500">{client.reviews} reviews</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-accent-teal">{client.rating}★</div>
                          <div className="text-xs text-gray-500">avg rating</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-accent-purple">12</div>
                    <div className="text-xs text-gray-500">Active Clients</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent-coral">2.4K</div>
                    <div className="text-xs text-gray-500">Total Reviews</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent-teal">98%</div>
                    <div className="text-xs text-gray-500">Response Rate</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass rounded-2xl px-6 py-4 shadow-xl"
            >
              <div className="text-xs text-gray-500 mb-1">Monthly Savings</div>
              <div className="text-2xl font-bold gradient-text">$4,800</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
