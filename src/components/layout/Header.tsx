'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ShoppingCart, Menu, X, Search } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'

export function Header() {
  const { cart, setIsCartOpen } = useCart()
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0)
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  
  const pathname = usePathname()
  const router = useRouter()
  const isShopPage = pathname?.startsWith('/shop')
  
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const isFirstRender = useRef(true)

  // Live search effect
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (!isSearchOpen) return

    const timer = setTimeout(() => {
      const params = new URLSearchParams(window.location.search)
      if (searchQuery.trim()) {
        params.set('q', searchQuery.trim())
      } else {
        params.delete('q')
      }
      
      // Use replace so we don't flood the browser history stack
      router.replace(`${pathname}?${params.toString()}`)
    }, 300) // 300ms debounce

    return () => clearTimeout(timer)
  }, [searchQuery, isSearchOpen, pathname, router])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Live search handles the actual routing.
    // Hitting enter just hides the mobile keyboard.
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }

  // Handle Scroll for Glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header 
        className="fixed top-0 left-0 w-full z-50 h-20 bg-white shadow-sm border-b border-[var(--line)] transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-pine hover:text-primary transition-colors -ml-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
              <img 
                src="/logo.jpg" 
                alt="Araku Naturals Millets Logo" 
                className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover shadow-sm transition-transform group-hover:scale-105" 
              />
              <span className="font-sans font-semibold text-lg sm:text-xl tracking-wide text-pine">
                Araku <span className="font-serif italic font-bold text-[#2e6b33] tracking-normal">Naturals</span> Millets
              </span>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-sans font-semibold text-sm">
            {[
              { name: 'Home', href: '/' },
              { name: 'Shop', href: '/shop' },
              { name: 'Oil Mill', href: '/oil-mill' },
              { name: 'Our story', href: '/about' }
            ].map((link) => {
              const isActive = pathname === link.href
              return (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className={`relative py-2 transition-colors duration-300 ${
                    isActive ? 'text-primary font-bold' : 'text-pine/70 hover:text-primary'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span 
                      layoutId="activeHeaderNav" 
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>
          
          {/* Right Action Icons */}
          {isShopPage && (
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search */}
              <form onSubmit={handleSearch} className={`flex items-center transition-all ${isSearchOpen ? 'w-48 sm:w-64 border-b border-pine' : 'w-8'}`}>
                {isSearchOpen && (
                  <input 
                    type="text" 
                    placeholder="Search by name, category, price..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent focus:outline-none text-sm text-pine px-2"
                    autoFocus
                  />
                )}
                <button 
                  type={isSearchOpen ? "submit" : "button"}
                  onClick={() => !isSearchOpen && setIsSearchOpen(true)}
                  className="p-2 text-pine hover:text-[var(--primary)] transition-colors flex-shrink-0"
                >
                  <Search size={22} />
                </button>
              </form>
              
              {/* Cart Icon */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-pine hover:text-[var(--primary)] transition-colors cursor-pointer"
              >
                <ShoppingCart size={24} />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-[var(--secondary)] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Menu Overlay with Framer Motion */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 w-full bg-white border-b border-[var(--line)] shadow-xl z-40 md:hidden"
          >
            <nav className="flex flex-col font-sans font-semibold text-pine p-4 gap-2">
              {[
                { name: 'Home', href: '/' },
                { name: 'Shop All', href: '/shop' },
                { name: 'Oil Mill', href: '/oil-mill' },
                { name: 'Our story', href: '/about' }
              ].map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link 
                    key={link.href}
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)} 
                    className={`p-4 rounded-xl transition-colors ${
                      isActive 
                        ? 'bg-primary/10 text-primary font-bold' 
                        : 'hover:bg-[var(--cream)] bg-[var(--cream)]/30 text-pine/80'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
