'use client'

import { motion } from 'framer-motion'
import { Leaf, ShieldCheck, Heart, Clock, Truck, Award } from 'lucide-react'

const indicators = [
  {
    icon: <ShieldCheck size={28} />,
    title: 'Certified Organic',
    description: '100% natural and grown without synthetic chemicals.'
  },
  {
    icon: <Heart size={28} />,
    title: 'No Preservatives',
    description: 'Purely natural with zero artificial additives.'
  },
  {
    icon: <Leaf size={28} />,
    title: 'Direct From Farmers',
    description: 'Ethically sourced directly from Araku tribes.'
  },
  {
    icon: <Award size={28} />,
    title: 'Cold Pressed',
    description: 'Traditional wood-pressed extraction methods.'
  },
  {
    icon: <Clock size={28} />,
    title: 'Freshly Packed',
    description: 'Packed to order to ensure maximum freshness.'
  },
  {
    icon: <Truck size={28} />,
    title: 'Fast Delivery',
    description: 'Secure and fast delivery across India.'
  }
]

export function TrustIndicators() {
  return (
    <section className="py-16 bg-white relative z-20 -mt-8 mx-4 sm:mx-6 md:mx-auto max-w-7xl rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[var(--line)]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
        {indicators.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex items-start gap-4 p-4 rounded-xl hover:bg-[var(--cream)] transition-colors group cursor-default"
          >
            <div className="w-14 h-14 rounded-full bg-[var(--cream)] flex items-center justify-center text-[var(--secondary)] group-hover:bg-[var(--secondary)] group-hover:text-white transition-colors shrink-0 shadow-sm">
              {item.icon}
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-pine mb-1 group-hover:text-[var(--secondary)] transition-colors">{item.title}</h4>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
