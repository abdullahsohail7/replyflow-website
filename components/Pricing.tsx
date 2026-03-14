'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses',
      price: { monthly: 19, annual: 15 },
      features: [
        '1 Business Location',
        'Up to 50 reviews/month',
        'AI Reply Generation',
        'Basic Analytics',
        'Email Support',
      ],
      highlighted: false,
      gradient: 'from-accent-purple to-accent-coral',
    },
    {
      name: 'Growth',
      description: 'For growing businesses',
      price: { monthly: 49, annual: 39 },
      features: [
        '5 Business Locations',
        'Up to 500 reviews/month',
        'Advanced AI + Brand Voice',
        'Sentiment Analysis',
        'Multi-location Dashboard',
        'Priority Support',
      ],
      highlighted: true,
      gradient: 'from-accent-coral to-accent-teal',
    },
    {
      name: 'Pro',
      description: 'For agencies & enterprises',
      price: { monthly: 99, annual: 79 },
      features: [
        'Unlimited Locations',
        'Unlimited Reviews',
        'White Label Option',
        'Team Collaboration',
        'Advanced Analytics',
        'API Access',
        'Dedicated Support',
      ],
      highlighted: false,
      gradient: 'from-accent-teal to-accent-purple',
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-bold mb-6 text-balance">
            Simple, Transparent{' '}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance mb-8">
            Choose the plan that's right for your business. No hidden fees.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-2 glass rounded-full p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isAnnual ? 'bg-[#111111] text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <div className="relative">
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  isAnnual ? 'bg-[#111111] text-white' : 'border-2 border-[#111111] text-[#111111] hover:bg-gray-50'
                }`}
              >
                Annual
              </button>
              <span className="absolute -top-2 -right-2 text-[10px] bg-accent-teal text-white px-1.5 py-0.5 rounded-full font-medium whitespace-nowrap">
                Save 20%
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`relative rounded-3xl p-8 transition-all ${
                plan.highlighted
                  ? 'glass shadow-2xl border-2 border-accent-purple/30'
                  : 'glass shadow-md hover:shadow-xl'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className={`px-4 py-1 bg-gradient-to-r ${plan.gradient} text-white text-xs font-semibold rounded-full shadow-lg`}>
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-600">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">
                    ${isAnnual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-gray-500">/month</span>
                </div>
                {isAnnual && (
                  <div className="text-sm text-accent-teal mt-2">
                    ${plan.price.annual * 12} billed annually
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-full font-semibold mb-6 transition-all ${
                  plan.highlighted
                    ? 'bg-[#111111] text-white hover:bg-[#222222] hover:scale-105'
                    : 'border-2 border-[#111111] bg-white text-[#111111] hover:bg-gray-50 hover:scale-105'
                }`}
              >
                Start Free Trial
              </button>

              {/* Features */}
              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <span className="text-accent-teal mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center glass rounded-2xl p-8 max-w-4xl mx-auto shadow-md"
        >
          <h3 className="text-2xl font-bold mb-3">Need a Custom Plan?</h3>
          <p className="text-gray-600 mb-6">
            We offer custom enterprise solutions for large organizations with specific requirements.
          </p>
          <button className="px-8 py-3 border-2 border-[#111111] bg-white text-[#111111] rounded-full font-semibold hover:bg-gray-50 hover:scale-105 transition-all group">
            Contact Sales
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
