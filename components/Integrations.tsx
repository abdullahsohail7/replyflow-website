'use client';

import { motion } from 'framer-motion';

export default function Integrations() {
  const integrations = [
    {
      name: 'Google Business Profile',
      description: 'Direct integration with Google My Business',
      icon: '🔵',
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Slack',
      description: 'Get notifications in your workspace',
      icon: '💬',
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Zapier',
      description: 'Connect with 5,000+ apps',
      icon: '⚡',
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'HubSpot',
      description: 'Sync with your CRM',
      icon: '🎯',
      color: 'from-orange-400 to-orange-600',
    },
    {
      name: 'Mailchimp',
      description: 'Email marketing automation',
      icon: '✉️',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      name: 'Webhooks',
      description: 'Build custom integrations',
      icon: '🔗',
      color: 'from-gray-500 to-gray-600',
    },
  ];

  return (
    <section id="integrations" className="py-24 px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 text-balance">
            Integrates With{' '}
            <span className="gradient-text">Your Workflow</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Connect ReplyFlow with the tools you already use every day.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-6 shadow-md hover:shadow-xl transition-all group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${integration.color} flex items-center justify-center text-2xl shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  {integration.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold mb-1 group-hover:text-accent-purple transition-colors">
                    {integration.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {integration.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* API Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 glass rounded-3xl p-8 max-w-4xl mx-auto text-center shadow-md"
        >
          <div className="text-4xl mb-4">🔌</div>
          <h3 className="text-2xl font-bold mb-3">Need Something Custom?</h3>
          <p className="text-gray-600 mb-6">
            Use our powerful REST API to build custom integrations and workflows tailored to your needs.
          </p>
          <button className="px-6 py-3 border-2 border-[#111111] bg-white text-[#111111] rounded-full text-sm font-semibold hover:bg-gray-50 hover:scale-105 transition-all group">
            View API Docs
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
