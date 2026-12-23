'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Leaf, Droplets, ShieldCheck, Heart } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-[var(--cream)] overflow-hidden pt-20">
      {/* Background Organic Shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--pine)]/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--secondary)]/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
      
      {/* Background Animated Leaves */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 text-[var(--secondary)] opacity-50"
      >
        <Leaf size={48} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 text-pine opacity-30"
      >
        <Leaf size={64} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pt-12 lg:pt-0"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[var(--line)] shadow-sm text-sm font-bold text-pine mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--secondary)] animate-pulse"></span>
            100% Natural & Chemical Free
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6 text-pine">
            Honest food from the <span className="text-[var(--secondary)]">hills of Araku.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[var(--muted)] mb-10 max-w-xl leading-relaxed">
            Cold-pressed oils, native millets, and raw forest honey. Sustainably grown, ethically sourced, and purely natural.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link href="/shop" className="bg-pine text-white font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-[#1a251d] hover:shadow-xl hover:-translate-y-1 transition-all w-fit">
              Shop Now <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>

        {/* Right Side Images - Premium Asymmetric Grid */}
        <div className="hidden lg:grid grid-cols-12 gap-4 h-[550px] relative items-center">
          {/* Column 1 */}
          <div className="col-span-6 flex flex-col gap-4">
            <motion.div 
              initial={{ opacity: 0, x: -40, y: 40 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="h-64 rounded-3xl overflow-hidden shadow-lg border-4 border-white relative group cursor-pointer"
            >
              <img src="/hero/img 2.jpg" alt="Araku Natural Honey" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -40, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.4 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-white relative group cursor-pointer"
            >
              <img src="/hero/img 1.jpg" alt="Araku Natural Produce" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </motion.div>
          </div>

          {/* Column 2 */}
          <div className="col-span-6 flex flex-col gap-4 mt-12">
            <motion.div 
              initial={{ opacity: 0, x: 40, y: 40 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.5 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-white relative group cursor-pointer"
            >
              <img src="/hero/img 3.jpg" alt="Araku Natural Oils" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 40, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.3 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="h-64 rounded-3xl overflow-hidden shadow-lg border-4 border-white relative group cursor-pointer"
            >
              <img src="/hero/img 4.jpg" alt="Araku Natural Millets" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </motion.div>
          </div>

          {/* Floating Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.8 }}
            className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-full shadow-xl z-35 flex items-center gap-2 text-sm font-bold text-pine border border-[var(--line)]"
          >
            <ShieldCheck size={18} className="text-[var(--secondary)] animate-pulse" /> 100% Organic Certified
          </motion.div>
        </div>
      </div>
    </section>
  )
}
