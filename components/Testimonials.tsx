'use client';

import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Maria Gonzalez',
      role: 'Owner',
      company: 'La Rosa Restaurant',
      image: '👩‍🍳',
      quote: 'ReplyFlow has been a game-changer. We went from responding to 30% of reviews to 100% — and our rating improved from 4.2 to 4.8 stars in just 3 months.',
      gradient: 'from-accent-purple to-accent-coral',
    },
    {
      name: 'Dr. James Chen',
      role: 'Practice Manager',
      company: 'Sunrise Dental',
      image: '👨‍⚕️',
      quote: 'As a busy dental practice, we simply didn\'t have time to respond to every review. ReplyFlow does it for us instantly, and the responses are genuinely thoughtful.',
      gradient: 'from-accent-coral to-accent-teal',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Digital Marketing Director',
      company: 'Apex Marketing Agency',
      image: '👩‍💼',
      quote: 'We manage 40+ client locations. ReplyFlow reduced our review management workload by 90%. It\'s the best investment we\'ve made this year.',
      gradient: 'from-accent-teal to-accent-purple',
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
            Loved by{' '}
            <span className="gradient-text">Thousands</span> of Businesses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            See what our customers have to say about ReplyFlow.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-8 shadow-md hover:shadow-xl transition-all"
            >
              {/* Stars */}
              <div className="text-accent-purple text-xl mb-4">★★★★★</div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-4 gap-8 glass rounded-3xl p-8 shadow-lg"
        >
          {[
            { value: '9,000+', label: 'Active Users' },
            { value: '2.5M+', label: 'Reviews Managed' },
            { value: '4.9/5', label: 'Customer Rating' },
            { value: '98%', label: 'Would Recommend' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
