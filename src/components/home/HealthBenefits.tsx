'use client'

import { motion } from 'framer-motion'
import { Activity, HeartPulse, Brain, BatteryCharging, Shield, ActivitySquare } from 'lucide-react'

const benefits = [
  {
    icon: <HeartPulse size={32} />,
    title: 'Heart Healthy',
    desc: 'Rich in magnesium which helps lower blood pressure and reduces risk of heart disease.'
  },
  {
    icon: <Activity size={32} />,
    title: 'Low Glycemic Index',
    desc: 'Perfect for diabetics. Digests slowly to prevent sudden spikes in blood sugar.'
  },
  {
    icon: <Brain size={32} />,
    title: 'Rich in Antioxidants',
    desc: 'Helps fight free radicals and prevents cellular damage.'
  },
  {
    icon: <BatteryCharging size={32} />,
    title: 'High Protein',
    desc: 'Excellent source of plant-based protein for muscle building and repair.'
  },
  {
    icon: <Shield size={32} />,
    title: 'Immunity Booster',
    desc: 'Packed with essential vitamins and minerals that strengthen the immune system.'
  },
  {
    icon: <ActivitySquare size={32} />,
    title: 'Weight Management',
    desc: 'High dietary fiber keeps you full longer, aiding in natural weight loss.'
  }
]

export function HealthBenefits() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold text-pine mb-6"
          >
            The Power of <span className="text-[var(--secondary)]">Millets</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[var(--muted)]"
          >
            Often called 'nutri-cereals', millets are highly nutritious, non-glutinous, and packed with health benefits that modern diets are missing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[var(--cream)] rounded-3xl p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-[var(--line)] group"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-pine mb-6 shadow-sm group-hover:bg-[var(--secondary)] group-hover:text-white transition-colors">
                {benefit.icon}
              </div>
              <h3 className="font-serif text-2xl font-bold text-pine mb-4">{benefit.title}</h3>
              <p className="text-[var(--muted)] leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
