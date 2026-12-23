'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'


const reasons = [
  "Sourced directly from indigenous farmers of Araku Valley",
  "100% organic farming without any synthetic pesticides",
  "Traditional wood-pressed extraction for oils",
  "Stone-ground flours to retain maximum nutrients",
  "No artificial colors, flavors, or preservatives",
  "Empowering local tribal communities"
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images Grid */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 relative"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[var(--secondary)] rounded-full flex items-center justify-center shadow-xl z-20">
              <span className="font-serif font-bold text-white text-center leading-tight text-xl">100%<br/>Natural</span>
            </div>
            
            <div className="relative w-full h-64 mt-8 rounded-3xl rounded-tr-none shadow-lg overflow-hidden">
              <img src="/whhy choose/image1.jpg" alt="100% Natural" className="w-full h-full object-cover" />
            </div>
            
            <div className="relative w-full h-64 rounded-3xl rounded-tl-none shadow-lg overflow-hidden">
              <img src="/whhy choose/image2.jpg" alt="Organic Quality" className="w-full h-full object-cover" />
            </div>
            
            <div className="relative w-full h-64 rounded-3xl rounded-bl-none shadow-lg overflow-hidden">
              <img src="/whhy choose/image3.jpg" alt="Traditional Processing" className="w-full h-full object-cover" />
            </div>
            
            <div className="relative w-full h-64 -mt-8 rounded-3xl rounded-br-none shadow-lg overflow-hidden">
              <img src="/whhy choose/image4.jpg" alt="Directly from Farmers" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-pine mb-6 leading-tight">
              Why Choose Aruku <span className="text-[var(--secondary)]">Natural Millets?</span>
            </h2>
            <p className="text-lg text-[var(--muted)] mb-8 leading-relaxed">
              We believe that food should be medicine, not poison. Our mission is to bring back the forgotten traditional foods of India, cultivated naturally by the indigenous tribes of Araku Valley. We ensure fair trade, sustainable practices, and absolute purity.
            </p>

            <div className="space-y-4">
              {reasons.map((reason, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={24} className="text-[var(--secondary)] shrink-0" />
                  <span className="text-pine font-bold text-lg">{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
