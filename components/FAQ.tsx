'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Is it safe to let AI auto-reply to reviews?',
      answer: 'Absolutely. ReplyFlow uses advanced AI trained on millions of review responses. You can choose to approve replies before posting or enable auto-post mode. Either way, our AI generates professional, contextually appropriate responses that match your brand voice.',
    },
    {
      question: 'Can I approve replies before they go live?',
      answer: 'Yes! You have full control. You can review and edit every AI-generated response before it\'s posted, or enable auto-post mode for reviews that meet certain criteria (like 4-5 star reviews). You decide what works best for your business.',
    },
    {
      question: 'Does it support multiple locations?',
      answer: 'Yes. Our Growth and Pro plans support multiple business locations. You can manage all your locations from a single dashboard, with unique brand voices and settings for each location if needed.',
    },
    {
      question: 'How does AI learn my brand voice?',
      answer: 'During onboarding, we analyze your existing review responses (if any) and ask you a few questions about your brand personality. The AI then adapts to match your tone — whether that\'s professional, casual, friendly, or anything in between. You can refine it anytime.',
    },
    {
      question: 'What if I receive a negative review?',
      answer: 'ReplyFlow sends instant alerts for negative reviews so you can address them quickly. The AI generates empathetic, solution-focused responses. For sensitive situations, you can always review and customize the reply before posting.',
    },
    {
      question: 'Do you offer a free trial?',
      answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required to start. You can test ReplyFlow risk-free and see the results for yourself.',
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Absolutely. There are no long-term contracts or cancellation fees. You can cancel your subscription at any time from your account settings.',
    },
    {
      question: 'How quickly does the AI respond to new reviews?',
      answer: 'ReplyFlow monitors your Google Business Profile in real-time. When a new review is posted, our AI generates a response within 2-5 seconds. You\'ll receive an instant notification to approve it (or it auto-posts if that\'s enabled).',
    },
  ];

  return (
    <section id="faq" className="py-24 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 text-balance">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-gray-600 text-balance">
            Everything you need to know about ReplyFlow.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass rounded-2xl overflow-hidden shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/50 transition-colors"
              >
                <span className="font-semibold text-lg pr-8">{faq.question}</span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl text-accent-purple flex-shrink-0"
                >
                  ↓
                </motion.span>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center glass rounded-2xl p-8 shadow-md"
        >
          <h3 className="text-xl font-bold mb-3">Still have questions?</h3>
          <p className="text-gray-600 mb-6">
            Our team is here to help. Get in touch and we'll answer any questions you have.
          </p>
          <button className="px-8 py-3 bg-[#111111] text-white rounded-full font-semibold hover:bg-[#222222] transition-all hover:scale-105">
            Contact Support
          </button>
        </motion.div>
      </div>
    </section>
  );
}
