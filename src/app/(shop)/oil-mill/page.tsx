import Image from 'next/image'
import Link from 'next/link'
import { Droplet, CheckCircle, MapPin, Clock, Phone } from 'lucide-react'

export const metadata = {
  title: 'Our Oil Mill | Araku Millets',
  description: 'Visit our traditional cold-pressed oil mill and physical store.',
}

export default function OilMillPage() {
  return (
    <div className="flex flex-col bg-[var(--cream)] min-h-screen pb-20">
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-pine opacity-5 pattern-dots" />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-[#e6f4ea] text-[#2e6b3b] px-4 py-2 rounded-full font-bold text-sm mb-6 shadow-sm border border-[#c3e6cb]">
            <Droplet size={16} fill="currentColor" /> Authentic & Pure
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-pine mb-6 leading-tight">
            Our Traditional <br />
            <span className="text-[var(--primary)]">Cold-Pressed Oil Mill</span>
          </h1>
          <p className="text-lg sm:text-xl text-[var(--muted)] max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience the authenticity of 100% pure, unrefined oils extracted right in front of your eyes at our physical store. We use traditional wooden press (Kachi Ghani) methods to retain all natural nutrients.
          </p>
          <Link href="/shop?cat=cold-pressed-oils" className="btn btn-primary px-8 py-4 rounded-full text-lg shadow-lg hover:-translate-y-1 transition-transform">
            Shop Our Oils Online
          </Link>
        </div>
      </section>

      {/* Gallery & Info Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-24">
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-pine">Traditional Extraction Process</h2>
            <p className="text-lg text-[var(--muted)] leading-relaxed">
              We extract our oils using the traditional cold-pressed method at low temperatures. This ensures that the natural aroma, taste, and nutritional value of the seeds are perfectly preserved. No chemicals, no heat, just pure nature.
            </p>
            <ul className="flex flex-col gap-3 mt-4">
              <li className="flex items-center gap-3 text-pine font-medium"><CheckCircle className="text-[var(--secondary)]" size={20} /> 100% Chemical Free</li>
              <li className="flex items-center gap-3 text-pine font-medium"><CheckCircle className="text-[var(--secondary)]" size={20} /> No Heat Applied</li>
              <li className="flex items-center gap-3 text-pine font-medium"><CheckCircle className="text-[var(--secondary)]" size={20} /> Retains Natural Antioxidants</li>
            </ul>
          </div>
          <div className="w-full lg:w-1/2 h-[400px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white">
            {/* The user needs to place their machine image here */}
            <img src="/oil mill/image 1.jpg" alt="Traditional Oil Mill Machine" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row-reverse gap-12 items-center mb-24">
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-pine">Visit Our Store</h2>
            <p className="text-lg text-[var(--muted)] leading-relaxed">
              Our offline store offers a wide variety of organic products, millets, and freshly extracted oils. Step in to experience the aroma of pure, natural goodness and pick up your daily essentials directly from our shelves.
            </p>
          </div>
          <div className="w-full lg:w-1/2 h-[400px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white">
            {/* The user needs to place their store interior image here */}
            <img src="/oil mill/image 2.jpg" alt="Araku Natural Store Interior" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-pine">Our Range of Pure Oils</h2>
            <p className="text-lg text-[var(--muted)] leading-relaxed">
              We proudly extract and serve a premium range of cold-pressed oils. Perfect for cooking, health, and wellness.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-[var(--line)] font-bold text-pine flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--primary)]" /> Cold Pressed Sesame Oil
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-[var(--line)] font-bold text-pine flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--primary)]" /> Cold Pressed Groundnut Oil
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-[var(--line)] font-bold text-pine flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--primary)]" /> Cold Pressed Coconut Oil
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-[var(--line)] font-bold text-pine flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--primary)]" /> Cold Pressed Mustard Oil
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-[var(--line)] font-bold text-pine flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--primary)]" /> Cold Pressed Sunflower Oil
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 h-[400px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white bg-white flex items-center justify-center p-4">
            {/* The user needs to place their sign board image here */}
            <img src="/oil mill/image 3.jpg" alt="Araku Natural Oils Sign" className="w-full h-full object-contain" />
          </div>
        </div>
      </section>

      {/* Stores Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-pine mb-4">
            Two stores across <br className="hidden sm:block" />
            Visakhapatnam
          </h2>
          <p className="text-[var(--muted)] text-lg mb-6">
            Open every day — walk in, smell the spices, and pick what's fresh.
          </p>
          <div className="w-12 h-1 bg-[var(--primary)] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Muralinagar Branch */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[var(--line)] hover:shadow-md transition-shadow flex flex-col">
            <div className="h-52 overflow-hidden bg-cream relative">
              <img src="/branches/Muralinagar.jpg" alt="Muralinagar Branch" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-[var(--primary)] text-xs font-bold uppercase tracking-wider mb-4">
                <MapPin size={14} /> Muralinagar, Visakhapatnam
              </div>
              <h3 className="font-serif text-2xl font-bold text-pine mb-6">Muralinagar Branch</h3>
              
              <div className="flex flex-col gap-4 text-[var(--muted)]">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 flex-shrink-0" />
                  <p>39-4-25, Vijay diagnostic, Muralinagar, Visakhapatnam, Andhra Pradesh 530007</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="flex-shrink-0" />
                  <p>Mon – Sun: 8:30 AM – 8:30 PM</p>
                </div>
                <div className="flex items-center gap-3 font-bold text-pine">
                  <Phone size={18} className="flex-shrink-0" />
                  <p>+91 7032126777</p>
                </div>
              </div>

              <div className="mt-auto pt-8 flex items-center gap-2 text-[var(--primary)] font-bold text-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--primary)] animate-pulse"></div>
                Open today · 8:30 AM – 8:30 PM
              </div>
            </div>
          </div>

          {/* Seethammadara Branch */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[var(--line)] hover:shadow-md transition-shadow flex flex-col">
            <div className="h-52 overflow-hidden bg-cream relative">
              <img src="/branches/seetammadhara.jpg" alt="Seethammadara Branch" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-[var(--primary)] text-xs font-bold uppercase tracking-wider mb-4">
                <MapPin size={14} /> Seethammadara, Visakhapatnam
              </div>
              <h3 className="font-serif text-2xl font-bold text-pine mb-6">Seethammadara Branch</h3>
              
              <div className="flex flex-col gap-4 text-[var(--muted)]">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 flex-shrink-0" />
                  <p>First Floor, 49-53-10/1 4th Town Road, Balayya Sastri Layout, Seethammadara, Visakhapatnam, Andhra Pradesh 530013</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="flex-shrink-0" />
                  <p>Mon – Sun: 8:30 AM – 8:30 PM</p>
                </div>
                <div className="flex items-center gap-3 font-bold text-pine">
                  <Phone size={18} className="flex-shrink-0" />
                  <p>+91 9550972999</p>
                </div>
              </div>

              <div className="mt-auto pt-8 flex items-center gap-2 text-[var(--primary)] font-bold text-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--primary)] animate-pulse"></div>
                Open today · 8:30 AM – 8:30 PM
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
