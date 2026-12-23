'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "Are your products 100% organic?",
    answer: "Yes, absolutely. We source our products directly from indigenous farmers in Araku Valley who have practiced natural, chemical-free farming for generations. We do not use any synthetic pesticides, fertilizers, or preservatives."
  },
  {
    question: "How long does shipping take?",
    answer: "We typically dispatch orders within 24 hours. Depending on your location in India, delivery usually takes between 3 to 7 business days. You will receive a tracking link via email and WhatsApp once your order is shipped."
  },
  {
    question: "Do you offer Cash on Delivery (COD)?",
    answer: "Yes, we offer Cash on Delivery across most pin codes in India. Please note that a nominal convenience fee might apply for COD orders."
  },
  {
    question: "Are your cold-pressed oils refined?",
    answer: "No, our oils are completely unrefined and cold-pressed (wood-pressed). This traditional method ensures that all the natural nutrients, aroma, and antioxidants are perfectly preserved."
  },
  {
    question: "What is your return policy?",
    answer: "Given the consumable nature of our products, we generally do not accept returns. However, if you receive a damaged or incorrect product, please reach out to our support within 48 hours with photos, and we will arrange a replacement or refund."
  }
]

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 bg-[var(--cream)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold text-pine mb-6"
          >
            Frequently Asked <span className="text-[var(--secondary)]">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-[var(--line)] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-[var(--cream)] transition-colors"
              >
                <span className="font-bold text-lg text-pine pr-8">{faq.question}</span>
                <ChevronDown 
                  className={`text-[var(--secondary)] shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  size={24} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-[var(--muted)] leading-relaxed border-t border-[var(--line)] mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
