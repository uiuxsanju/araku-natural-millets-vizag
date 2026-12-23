const fs = require('fs');
const path = require('path');

const dir = 'src/app/(shop)/about/components';

const contents = {
  'QualitySection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryQuality } from '../types';
import { CheckCircle2 } from 'lucide-react';

export function QualitySection({ quality }: { quality: StoryQuality[] }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-cream/50 p-10 md:p-16 rounded-3xl border border-line shadow-sm text-center">
          <h2 className="text-4xl font-serif font-bold text-pine mb-6">Our Quality Promise</h2>
          <p className="text-lg text-muted mb-12 max-w-2xl mx-auto">We never compromise when it comes to the purity and safety of your food. Our standards are uncompromising.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            {quality.map((q, idx) => (
              <motion.div 
                key={q.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-line hover:border-[var(--primary)] transition-colors"
              >
                <CheckCircle2 className="text-[var(--primary)] shrink-0" size={24} />
                <span className="font-bold text-pine">{q.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}`,
  'BenefitsSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryBenefits } from '../types';
import * as Icons from 'lucide-react';

export function BenefitsSection({ benefits }: { benefits: StoryBenefits[] }) {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-pine mb-4">Why Millets Matter</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">Ancient superfoods packed with modern health benefits.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => {
            const IconComponent = (Icons as any)[benefit.icon] || Icons.HeartPulse;
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center text-[var(--secondary)] mb-6 shadow-sm border border-line group-hover:scale-110 group-hover:bg-[var(--secondary)] group-hover:text-white transition-all duration-300">
                  <IconComponent size={36} />
                </div>
                <h3 className="text-xl font-bold text-pine mb-3">{benefit.title}</h3>
                <p className="text-muted leading-relaxed text-sm">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}`,
  'StatsSection.tsx': `
'use client';
import { motion, useAnimation, useInView } from 'framer-motion';
import type { StoryStats } from '../types';
import { useEffect, useRef, useState } from 'react';

// Component to handle number animation
const Counter = ({ value }: { value: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  
  // Extract number and suffix (e.g. "5000+" -> num: 5000, suffix: "+")
  const numMatch = value.match(/\\d+/);
  const num = numMatch ? parseInt(numMatch[0], 10) : 0;
  const suffix = value.replace(/[\\d]/g, '');

  useEffect(() => {
    if (isInView && num > 0) {
      let start = 0;
      const end = num;
      const duration = 2000; 
      const increment = end / (duration / 16); 
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    } else if (isInView) {
      setCount(num);
    }
  }, [isInView, num]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export function StatsSection({ stats }: { stats: StoryStats[] }) {
  return (
    <section className="py-20 bg-pine text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center p-4"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-[var(--primary)] mb-2">
                <Counter value={stat.value} />
              </div>
              <div className="text-sm md:text-base font-medium tracking-wide uppercase text-white/80">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'TestimonialsSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryTestimonials } from '../types';
import { Star } from 'lucide-react';

export function TestimonialsSection({ testimonials }: { testimonials: StoryTestimonials[] }) {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-pine mb-4">Customer Trust</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">Don't just take our word for it. Hear what our family of customers has to say.</p>
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[300px] md:min-w-[400px] bg-cream/30 p-8 rounded-3xl snap-center shrink-0 border border-line relative"
            >
              <div className="text-6xl text-[var(--secondary)] absolute top-4 left-6 opacity-20 font-serif">"</div>
              <div className="flex text-yellow-400 mb-6 relative z-10">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-lg text-pine italic leading-relaxed mb-8 relative z-10">"{t.review}"</p>
              <h4 className="font-bold text-pine">- {t.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'CertificationsSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryCertifications } from '../types';

export function CertificationsSection({ certifications }: { certifications: StoryCertifications[] }) {
  return (
    <section className="py-16 bg-cream border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-sm font-bold tracking-widest uppercase text-muted mb-8">Our Certifications & Trust</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, filter: 'grayscale(100%)' }}
              whileInView={{ opacity: 1, filter: 'grayscale(0%)' }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex flex-col items-center gap-3"
            >
              <img src={cert.logo_url} alt={cert.name} className="h-20 object-contain mix-blend-multiply" />
              <span className="text-xs font-bold text-pine uppercase">{cert.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'GallerySection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryGallery } from '../types';

export function GallerySection({ gallery }: { gallery: StoryGallery[] }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-pine mb-4">Photo Gallery</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">Glimpses of Araku Valley and our beautiful journey.</p>
        </div>
        
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {gallery.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img src={img.image_url} alt={img.caption || 'Gallery Image'} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
              {img.caption && (
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                  <span className="text-white font-bold text-lg">{img.caption}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'FaqSection.tsx': `
'use client';
import { motion, AnimatePresence } from 'framer-motion';
import type { StoryFaqs } from '../types';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FaqSection({ faqs }: { faqs: StoryFaqs[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-pine mb-4">Frequently Asked Questions</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-line overflow-hidden"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-cream/20 transition-colors"
              >
                <span className="font-bold text-pine text-lg pr-8">{faq.question}</span>
                <ChevronDown className={\`shrink-0 text-[var(--primary)] transition-transform duration-300 \${openId === faq.id ? 'rotate-180' : ''}\`} />
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-muted leading-relaxed pt-2 border-t border-line">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'CtaSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryContent } from '../types';
import Link from 'next/link';

export function CtaSection({ content }: { content: StoryContent }) {
  return (
    <section className="py-32 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80')] bg-cover bg-center bg-fixed relative">
      <div className="absolute inset-0 bg-pine/90 backdrop-blur-sm"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-10 leading-tight">
            {content.cta_heading}
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link 
              href="/shop" 
              className="w-full sm:w-auto px-8 py-4 bg-[var(--primary)] text-white font-bold rounded-full hover:bg-[var(--primary)]/90 transition-all hover:-translate-y-1 shadow-lg text-lg"
            >
              {content.cta_btn1_text}
            </Link>
            <Link 
              href="/contact" 
              className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all hover:-translate-y-1 border border-white/30 text-lg"
            >
              {content.cta_btn2_text}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}`
};

Object.entries(contents).forEach(([filename, code]) => {
  fs.writeFileSync(path.join(dir, filename), code);
});
console.log('Batch 2 done.');
