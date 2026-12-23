const fs = require('fs');
const path = require('path');

const dir = 'src/app/(shop)/about/components';

const contents = {
  'HeroSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryContent } from '../types';
import Link from 'next/link';

export function HeroSection({ content }: { content: StoryContent }) {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80)' }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      </div>
      
      {/* Floating Leaves Animation */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-6 h-6 rounded-full bg-green-500/20 blur-sm"
            initial={{ y: -50, x: Math.random() * 100 + '%' }}
            animate={{ 
              y: '120vh', 
              x: \`calc(\${Math.random() * 100}% + \${Math.random() * 100 - 50}px)\`,
              rotate: 360
            }}
            transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, ease: 'linear', delay: Math.random() * 5 }}
          />
        ))}
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-sm font-medium tracking-wider mb-6 border border-white/30 backdrop-blur-md">
            {content.hero_badge}
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-lg">
            {content.hero_heading}
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            {content.hero_subheading}
          </p>
          <Link href="/shop" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-pine bg-white rounded-full hover:bg-cream transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1">
            {content.hero_cta_text}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}`,
  'WhoWeAreSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryContent } from '../types';
import Image from 'next/image';

export function WhoWeAreSection({ content }: { content: StoryContent }) {
  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src={content.who_image || "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80"}
              alt="Farmers"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine/80 to-transparent"></div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-pine mb-8">{content.who_heading}</h2>
            <p className="text-lg text-muted leading-relaxed mb-10">
              {content.who_description}
            </p>
            <div className="p-8 bg-white rounded-2xl shadow-lg border-l-4 border-[var(--primary)] relative">
              <span className="text-6xl text-[var(--primary)] absolute top-2 left-4 opacity-20 font-serif">"</span>
              <p className="text-2xl font-serif text-pine font-medium italic relative z-10">
                {content.who_quote}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}`,
  'TimelineSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryTimeline } from '../types';
import * as Icons from 'lucide-react';

export function TimelineSection({ timeline }: { timeline: StoryTimeline[] }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-pine mb-4">The Beginning</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">Why we started this journey to reconnect people with nutritious traditional foods.</p>
        </div>
        
        <div className="relative border-l-2 border-cream ml-4 md:ml-0 md:pl-0">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-cream -translate-x-1/2"></div>
          {timeline.map((item, index) => {
            const IconComponent = (Icons as any)[item.icon] || Icons.Circle;
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={\`mb-12 relative flex items-center w-full \${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}\`}
              >
                <div className="md:w-1/2"></div>
                <div className="absolute left-[-29px] md:left-1/2 top-0 md:top-1/2 w-14 h-14 bg-white rounded-full border-4 border-cream flex items-center justify-center -translate-y-1/2 md:-translate-x-1/2 z-10 shadow-sm text-primary">
                  <IconComponent size={24} />
                </div>
                <div className={\`w-full md:w-1/2 pl-8 md:pl-0 \${isEven ? 'md:pr-12 text-left md:text-right' : 'md:pl-12 text-left'}\`}>
                  <div className="bg-cream/30 p-6 rounded-2xl hover:shadow-lg transition-shadow border border-line">
                    <span className="text-primary font-bold text-sm tracking-wider uppercase block mb-2">{item.year}</span>
                    <h3 className="text-2xl font-serif font-bold text-pine mb-3">{item.title}</h3>
                    <p className="text-muted leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}`,
  'MissionSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryContent } from '../types';
import { Target, Eye, Heart } from 'lucide-react';

export function MissionSection({ content }: { content: StoryContent }) {
  const cards = [
    { title: 'Our Mission', desc: content.mission_text, icon: Target, color: 'bg-blue-50 text-blue-600' },
    { title: 'Our Vision', desc: content.vision_text, icon: Eye, color: 'bg-green-50 text-green-600' },
    { title: 'Core Purpose', desc: content.purpose_text, icon: Heart, color: 'bg-rose-50 text-rose-600' }
  ];

  return (
    <section className="py-24 bg-pine text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Driven by Purpose
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl hover:bg-white/20 transition-all text-center group"
            >
              <div className={\`w-20 h-20 mx-auto rounded-full flex items-center justify-center \${card.color} mb-6 group-hover:scale-110 transition-transform\`}>
                <card.icon size={36} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">{card.title}</h3>
              <p className="text-white/80 leading-relaxed text-lg">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'ValuesSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryValues } from '../types';
import * as Icons from 'lucide-react';

export function ValuesSection({ values }: { values: StoryValues[] }) {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-pine mb-4">Our Values</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">The principles that guide every decision we make.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => {
            const IconComponent = (Icons as any)[val.icon] || Icons.Star;
            return (
              <motion.div
                key={val.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-line hover:shadow-xl hover:-translate-y-2 transition-all group"
              >
                <div className="w-14 h-14 bg-cream rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <IconComponent size={28} />
                </div>
                <h3 className="text-xl font-bold text-pine mb-3">{val.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{val.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}`,
  'FarmersSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryFarmers } from '../types';

export function FarmersSection({ farmers }: { farmers: StoryFarmers[] }) {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-pine mb-4">Meet Our Farmers</h2>
          <p className="text-lg text-muted max-w-3xl mx-auto leading-relaxed">
            Our farmers wake up before sunrise. They cultivate crops naturally with deep respect for the land, using traditional harvesting methods to ensure you receive the purest food while supporting their families.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {farmers.map((farmer, idx) => (
            <motion.div
              key={farmer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group rounded-3xl overflow-hidden bg-cream/30 border border-line hover:shadow-2xl transition-all"
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={farmer.image_url} 
                  alt={farmer.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <h3 className="text-2xl font-serif font-bold text-white">{farmer.name}</h3>
                  <p className="text-white/80 font-medium">{farmer.village}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-line">
                  <span className="text-muted text-sm uppercase tracking-wide">Experience</span>
                  <span className="font-bold text-pine">{farmer.experience}</span>
                </div>
                <div>
                  <span className="text-muted text-sm uppercase tracking-wide block mb-1">Specialization</span>
                  <span className="font-semibold text-primary">{farmer.specialization}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}`,
  'ProcessSection.tsx': `
'use client';
import { motion } from 'framer-motion';
import type { StoryProcess } from '../types';
import * as Icons from 'lucide-react';

export function ProcessSection({ process }: { process: StoryProcess[] }) {
  return (
    <section className="py-24 bg-pine text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-serif font-bold mb-4">From Farm to Your Home</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">Discover the journey our millets take, maintaining purity at every step.</p>
        </div>
        
        <div className="relative flex flex-wrap justify-center gap-8 md:gap-12">
          {process.map((step, idx) => {
            const IconComponent = (Icons as any)[step.icon] || Icons.ArrowRight;
            const isLast = idx === process.length - 1;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative flex flex-col items-center w-40 text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-4 group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] transition-colors relative z-10">
                  <IconComponent size={32} />
                </div>
                <h3 className="font-bold text-sm uppercase tracking-wider mb-2">{step.title}</h3>
                <p className="text-xs text-white/60">{step.description}</p>
                
                {!isLast && (
                  <div className="hidden md:block absolute top-10 left-[80px] w-full h-px bg-white/20 -z-0">
                     <Icons.ChevronRight className="absolute -right-3 -top-3 text-white/40" size={24} />
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}`
};

Object.entries(contents).forEach(([filename, code]) => {
  fs.writeFileSync(path.join(dir, filename), code);
});
console.log('Batch 1 done.');
