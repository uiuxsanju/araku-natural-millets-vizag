'use client'

import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-pine text-white pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--secondary)]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & About */}
          <div className="lg:pr-8">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <img src="/logo.jpg" alt="Araku Naturals Millets Logo" className="w-12 h-12 rounded-full object-cover shadow-sm transition-transform group-hover:scale-105" />
              <span className="font-sans font-bold text-xl sm:text-2xl tracking-tight text-white">
                Araku <span className="text-[var(--secondary)]">Naturals</span> Millets
              </span>
            </Link>
            <p className="text-[var(--muted)] text-sm leading-relaxed mb-8">
              Bringing nature's purest goodness directly from the tribes of Aruku Valley to your doorstep. 100% natural, chemical-free, and traditionally processed.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--secondary)] transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--secondary)] transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--secondary)] transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--secondary)] transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white font-bold">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-sm text-[var(--muted)]">
              <li><Link href="/shop" className="hover:text-[var(--secondary)] transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[var(--secondary)]"></span> All Products</Link></li>
              <li><Link href="/about" className="hover:text-[var(--secondary)] transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[var(--secondary)]"></span> Our Story</Link></li>
              <li><Link href="/recipes" className="hover:text-[var(--secondary)] transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[var(--secondary)]"></span> Healthy Recipes</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--secondary)] transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[var(--secondary)]"></span> Contact Us</Link></li>
              <li><Link href="/admin/login" className="hover:text-[var(--secondary)] transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[var(--secondary)]"></span> Admin Portal</Link></li>
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white font-bold">Top Categories</h4>
            <ul className="flex flex-col gap-4 text-sm text-[var(--muted)]">
              <li><Link href="/shop?cat=millets" className="hover:text-[var(--secondary)] transition-colors">Natural Millets</Link></li>
              <li><Link href="/shop?cat=oils" className="hover:text-[var(--secondary)] transition-colors">Cold Pressed Oils</Link></li>
              <li><Link href="/shop?cat=honey" className="hover:text-[var(--secondary)] transition-colors">Raw Forest Honey</Link></li>
              <li><Link href="/shop?cat=flours" className="hover:text-[var(--secondary)] transition-colors">Stone Ground Flours</Link></li>
              <li><Link href="/shop?cat=spices" className="hover:text-[var(--secondary)] transition-colors">Traditional Spices</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white font-bold">Stay Healthy</h4>
            <p className="text-[var(--muted)] text-sm mb-4">
              Subscribe to get health tips, new recipes, and exclusive offers directly in your inbox.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--secondary)] transition-colors"
                required
              />
              <button 
                type="submit" 
                className="w-full bg-[var(--secondary)] text-white font-bold rounded-lg px-4 py-3 hover:bg-[#b0d12e] transition-colors shadow-lg"
              >
                Subscribe Now
              </button>
            </form>
          </div>
          
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[var(--muted)] text-sm">
          <div>
            &copy; {new Date().getFullYear()} Aruku Natural Millets. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
