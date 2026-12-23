'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    title: 'Native Millets',
    description: 'Rich in fiber and incredibly healthy. Grown naturally without chemicals.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800',
    slug: 'millets',
    color: 'bg-[#f4ebd0]'
  },
  {
    title: 'Cold Pressed Oils',
    description: 'Traditional wood-pressed oils retaining all natural nutrients.',
    image: 'https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?q=80&w=800',
    slug: 'oils',
    color: 'bg-[#fff4d4]'
  },
  {
    title: 'Raw Forest Honey',
    description: 'Collected from the deep forests of Araku Valley.',
    image: 'https://images.unsplash.com/photo-1587049352851-8d4e89134a94?q=80&w=800',
    slug: 'honey',
    color: 'bg-[#ffe8d6]'
  },
  {
    title: 'Traditional Spices',
    description: 'Aromatic, hand-pounded spices for authentic flavors.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800',
    slug: 'spices',
    color: 'bg-[#ffd6d6]'
  }
]

export function CategoryShowcase() {
  return (
    <section className="py-24 bg-[var(--cream)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-pine mb-4">Shop by Category</h2>
            <p className="text-lg text-[var(--muted)]">Explore our wide range of 100% natural and organic products carefully curated for your health.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/shop" className="group flex items-center gap-2 font-bold text-pine hover:text-[var(--primary)] transition-colors">
              View All Categories <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link href={`/shop?category=${cat.slug}`} className="group block relative rounded-3xl overflow-hidden h-[400px]">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 w-full p-6 z-20 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="font-serif text-2xl font-bold text-white mb-2 group-hover:text-[var(--secondary)] transition-colors">{cat.title}</h3>
                  <p className="text-white/80 text-sm line-clamp-2">{cat.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
