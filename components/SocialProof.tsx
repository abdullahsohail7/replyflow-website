'use client';

import { motion } from 'framer-motion';

export default function SocialProof() {
  const categories = [
    { name: 'Restaurants', count: '2,400+' },
    { name: 'Dental Clinics', count: '1,800+' },
    { name: 'Hotels', count: '950+' },
    { name: 'Agencies', count: '650+' },
    { name: 'Retail Stores', count: '3,200+' },
  ];

  return (
    <section className="py-16 px-6 lg:px-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-8">
            Trusted by businesses worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-bold mb-2 gradient-text">{category.count}</div>
              <div className="text-sm text-gray-600">{category.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
