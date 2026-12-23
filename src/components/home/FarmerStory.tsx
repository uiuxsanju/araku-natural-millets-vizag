'use client'

import { motion } from 'framer-motion'
import { Play } from 'lucide-react'


export function FarmerStory() {
  return (
    <section className="py-24 bg-pine text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2000')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h4 className="!text-white font-bold tracking-widest uppercase mb-4">Our Roots</h4>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight !text-white">
              Empowering the hands that feed us.
            </h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Deep in the misty hills of Araku Valley, indigenous tribes have been practicing natural farming for centuries. We partner directly with these communities to bring you food that is grown with respect for the earth and traditional wisdom.
            </p>
            <p className="text-lg text-white/80 mb-10 leading-relaxed">
              Every purchase you make goes directly towards supporting these families, preserving their ancient agricultural practices, and protecting the rich biodiversity of the region.
            </p>
            

          </motion.div>

          {/* Images Grid */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 relative h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="/our roots.jpg" 
              alt="Araku Valley Farmer" 
              className="w-full h-full object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-pine/90 via-pine/20 to-transparent"></div>
            
            {/* Quote */}
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-serif text-2xl italic text-white mb-4">
                "We don't just grow food. We nurture the soil for the generations to come."
              </p>
              <p className="font-bold text-[var(--secondary)]">- Somayya, Organic Farmer, Araku</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
