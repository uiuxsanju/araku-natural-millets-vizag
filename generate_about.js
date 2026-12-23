const fs = require('fs');
const path = require('path');

const dir = 'src/app/(shop)/about/components';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

const components = [
  { name: 'HeroSection', props: 'content: StoryContent' },
  { name: 'WhoWeAreSection', props: 'content: StoryContent' },
  { name: 'TimelineSection', props: 'timeline: StoryTimeline[]' },
  { name: 'MissionSection', props: 'content: StoryContent' },
  { name: 'ValuesSection', props: 'values: StoryValues[]' },
  { name: 'FarmersSection', props: 'farmers: StoryFarmers[]' },
  { name: 'ProcessSection', props: 'process: StoryProcess[]' },
  { name: 'QualitySection', props: 'quality: StoryQuality[]' },
  { name: 'BenefitsSection', props: 'benefits: StoryBenefits[]' },
  { name: 'StatsSection', props: 'stats: StoryStats[]' },
  { name: 'TestimonialsSection', props: 'testimonials: StoryTestimonials[]' },
  { name: 'CertificationsSection', props: 'certifications: StoryCertifications[]' },
  { name: 'GallerySection', props: 'gallery: StoryGallery[]' },
  { name: 'FaqSection', props: 'faqs: StoryFaqs[]' },
  { name: 'CtaSection', props: 'content: StoryContent' },
];

components.forEach(c => {
  const code = `'use client';\n\nimport { motion } from 'framer-motion';\nimport type { ${c.props.split(':')[1].replace('[]', '').trim()} } from '../types';\n\nexport function ${c.name}({ ${c.props.split(':')[0]} }: { ${c.props} }) {\n  return (\n    <section className="py-20 bg-white">\n      <div className="max-w-7xl mx-auto px-4 sm:px-6">\n        <motion.div\n          initial={{ opacity: 0, y: 20 }}\n          whileInView={{ opacity: 1, y: 0 }}\n          viewport={{ once: true }}\n          transition={{ duration: 0.6 }}\n        >\n          <h2 className="text-3xl font-serif text-pine font-bold text-center mb-10">${c.name}</h2>\n          {/* Implementation here */}\n        </motion.div>\n      </div>\n    </section>\n  );\n}\n`;
  fs.writeFileSync(path.join(dir, `${c.name}.tsx`), code);
});

console.log('Components generated.');
