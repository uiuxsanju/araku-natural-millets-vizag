'use client';
import { Leaf, ShieldCheck, Package, MapPin, Clock, Phone, Droplet, Award, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="w-full bg-[#f6f5ee] text-pine overflow-hidden font-sans">
      
      {/* SECTION 1: HERO */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        {/* Background decorative blob */}
        <div className="absolute top-20 -left-10 w-40 h-40 bg-[#eef1e6] rounded-full blur-3xl opacity-60"></div>
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
          
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <span className="text-[#8a9a40] font-bold text-sm tracking-widest uppercase mb-4">
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-pine mb-8 leading-[1.1]">
              Honest food, grown the old way
            </h1>
            
            <div className="space-y-6 text-[#5c6861] text-lg leading-relaxed mb-10">
              <p>
                Aruku Natural Millets began with a simple belief — that the food our
                grandparents ate was better. Less processed, more nourishing, and full of
                taste that modern shortcuts strip away.
              </p>
              <p>
                We work directly with farmers across the Araku highlands, reviving native
                millets and traditional cold-pressing methods. Every oil is pressed without
                heat, every podi roasted in small batches, and every jar of honey is raw and
                unfiltered.
              </p>
              <p>
                No preservatives. No adulteration. Just nature's goodness, brought to your
                doorstep.
              </p>
            </div>
            
            <button className="inline-flex items-center gap-2 bg-[#558b1f] hover:bg-[#436e18] text-white px-8 py-4 rounded-full font-bold text-lg transition-colors">
              Explore our products
              <ArrowRight size={20} />
            </button>
          </div>
          
          <div className="w-full lg:w-1/2">
            <div className="relative w-full rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="/oil mill/cover.jpg" 
                alt="Araku Natural Millets Story" 
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURES */}
      <section className="w-full bg-[#f6f5ee] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-[#eae9e2]">
              <div className="mb-6">
                <Leaf className="text-[#3b5936]" size={36} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-pine mb-4">Naturally grown</h3>
              <p className="text-[#6d7a71] leading-relaxed">
                Sourced from chemical-free farms and tribal highland cultivators who farm the traditional, rain-fed way.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-[#eae9e2]">
              <div className="mb-6">
                <ShieldCheck className="text-[#b27941]" size={36} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-pine mb-4">No preservatives</h3>
              <p className="text-[#6d7a71] leading-relaxed">
                We never add colours, flavours or shelf-life chemicals. What you taste is the real, honest thing.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-[#eae9e2]">
              <div className="mb-6">
                <Package className="text-[#b27941]" size={36} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-pine mb-4">Small-batch fresh</h3>
              <p className="text-[#6d7a71] leading-relaxed">
                Pressed, roasted and milled in limited lots so freshness and quality stay consistent, batch after batch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CERTIFICATIONS */}
      <section className="w-full bg-[#f8f9f2] py-16 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#e6e9db] to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-6">
            
            {/* Pill 1 */}
            <div className="bg-white rounded-2xl p-5 px-6 flex items-center gap-5 shadow-sm border border-[#eae9e2] min-w-[280px]">
              <div className="w-12 h-12 rounded-full bg-[#e8f1dd] flex items-center justify-center shrink-0">
                <ShieldCheck className="text-[#4a6b3e]" size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-serif font-bold text-pine text-lg">FSSAI Certified</h4>
                <p className="text-[#849288] text-sm">Govt. food-safety approved</p>
              </div>
            </div>

            {/* Pill 2 */}
            <div className="bg-white rounded-2xl p-5 px-6 flex items-center gap-5 shadow-sm border border-[#eae9e2] min-w-[280px]">
              <div className="w-12 h-12 rounded-full bg-[#e8f1dd] flex items-center justify-center shrink-0">
                <Leaf className="text-[#4a6b3e]" size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-serif font-bold text-pine text-lg">100% Organic</h4>
                <p className="text-[#849288] text-sm">Chemical-free farming</p>
              </div>
            </div>

            {/* Pill 3 */}
            <div className="bg-white rounded-2xl p-5 px-6 flex items-center gap-5 shadow-sm border border-[#eae9e2] min-w-[280px]">
              <div className="w-12 h-12 rounded-full bg-[#f4ebd0] flex items-center justify-center shrink-0">
                <Droplet className="text-[#967d3d]" size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-serif font-bold text-pine text-lg">Cold-Pressed</h4>
                <p className="text-[#849288] text-sm">No heat, no refining</p>
              </div>
            </div>

            {/* Pill 4 */}
            <div className="bg-white rounded-2xl p-5 px-6 flex items-center gap-5 shadow-sm border border-[#eae9e2] min-w-[280px]">
              <div className="w-12 h-12 rounded-full bg-[#f4ebd0] flex items-center justify-center shrink-0">
                <Award className="text-[#967d3d]" size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-serif font-bold text-pine text-lg">No Preservatives</h4>
                <p className="text-[#849288] text-sm">Nothing artificial added</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: STORES */}
      <section className="w-full bg-[#eef1e6] py-24 relative overflow-hidden">
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          
          <span className="text-[#8a9a40] font-bold text-sm tracking-widest uppercase mb-4 block">
            COME SAY HELLO
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-pine mb-4">
            Two stores across<br/>Visakhapatnam
          </h2>
          <p className="text-[#6d7a71] text-lg mb-8">
            Open every day — walk in, smell the spices, and pick what's fresh.
          </p>
          
          <div className="w-12 h-1 bg-[#8a9a40] mx-auto mb-16 rounded-full"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            
            {/* Store 1 */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm">
              <div className="flex items-center gap-2 text-[#7d9c28] font-bold text-xs tracking-wider uppercase mb-3">
                <MapPin size={14} />
                <span>Muralinagar, Visakhapatnam</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-pine mb-8">Muralinagar Branch</h3>
              
              <div className="space-y-5 text-[#5c6861] mb-10">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-[#8a9a40] shrink-0 mt-0.5" />
                  <p>39-4-25, Burma Colony, Muralinagar, Madhavadhara, Visakhapatnam, Andhra Pradesh 530007</p>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={20} className="text-[#8a9a40] shrink-0 mt-0.5" />
                  <p>Mon – Sun: 8:30 AM – 8:30 PM</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone size={20} className="text-[#8a9a40] shrink-0" />
                  <p className="font-bold text-pine">+91 7032126777</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-[#558b1f] font-bold text-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-[#558b1f] ring-4 ring-[#eaf2e2]"></div>
                <span>Open today · 8:30 AM – 8:30 PM</span>
              </div>
            </div>

            {/* Store 2 */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm">
              <div className="flex items-center gap-2 text-[#7d9c28] font-bold text-xs tracking-wider uppercase mb-3">
                <MapPin size={14} />
                <span>Seethammadara, Visakhapatnam</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-pine mb-8">Seethammadara Branch</h3>
              
              <div className="space-y-5 text-[#5c6861] mb-10">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-[#8a9a40] shrink-0 mt-0.5" />
                  <p>First Floor, 49-53-10/1 4th Town Road, Balayya Sastri Layout, Seethammadara, Visakhapatnam, Andhra Pradesh 530013</p>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={20} className="text-[#8a9a40] shrink-0 mt-0.5" />
                  <p>Mon – Sun: 8:30 AM – 8:30 PM</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone size={20} className="text-[#8a9a40] shrink-0" />
                  <p className="font-bold text-pine">+91 9550972999</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-[#558b1f] font-bold text-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-[#558b1f] ring-4 ring-[#eaf2e2]"></div>
                <span>Open today · 8:30 AM – 8:30 PM</span>
              </div>
            </div>

          </div>
        </div>
      </section>
      
    </div>
  );
}
