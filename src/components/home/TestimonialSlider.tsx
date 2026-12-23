'use client'

import { motion } from 'framer-motion'
import { Star, BadgeCheck } from 'lucide-react'
import Image from 'next/image'

// Placeholder data until we hook it up to Supabase
const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Bangalore',
    rating: 5,
    text: "The groundnut oil is exactly like what my grandmother used to make. Highly recommended!",
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200'
  },
  {
    id: 2,
    name: 'Rahul Verma',
    location: 'Mumbai',
    rating: 5,
    text: "Switched to Foxtail millet for my diet and the results have been phenomenal. So pure.",
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200'
  },
  {
    id: 3,
    name: 'Anita Desai',
    location: 'Hyderabad',
    rating: 5,
    text: "The wild forest honey is out of this world. Beautiful complex flavor.",
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200'
  },
  {
    id: 4,
    name: 'Vikram Singh',
    location: 'Delhi',
    rating: 5,
    text: "Excellent packaging. The Ragi flour is extremely fine and makes the softest rotis.",
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200'
  }
]

export function TestimonialSlider() {
  // Duplicate the array to create a seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials]

  return (
    <section className="py-24 bg-[var(--pine)] overflow-hidden relative">
      {/* Decorative BG */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold !text-white mb-6"
          >
            Loved by <span className="text-[var(--secondary)]">Thousands</span>
          </motion.h2>
        </div>
      </div>

      {/* Auto-Scrolling Marquee Container */}
      <div className="relative w-full overflow-hidden flex">
        {/* Left/Right Fades */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-[var(--pine)] to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[var(--pine)] to-transparent z-20 pointer-events-none" />

        <motion.div
          className="flex gap-6 whitespace-nowrap pl-6"
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {duplicatedTestimonials.map((t, i) => (
            <div
              key={`${t.id}-${i}`}
              className="w-[280px] h-[280px] bg-white rounded-3xl p-6 shadow-xl flex flex-col justify-between shrink-0 hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              {/* Top part: Stars and Text */}
              <div className="whitespace-normal">
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-[var(--muted)] text-sm leading-relaxed italic line-clamp-4">
                  "{t.text}"
                </p>
              </div>
              
              {/* Bottom part: User Info */}
              <div className="flex items-center gap-3 border-t border-[var(--line)] pt-4 mt-4">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 bg-cream">
                  <Image src={t.image} alt={t.name} fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <h4 className="font-bold text-pine text-sm flex items-center gap-1">
                    {t.name} <BadgeCheck size={14} className="text-blue-500" />
                  </h4>
                  <p className="text-xs text-[var(--muted)]">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
