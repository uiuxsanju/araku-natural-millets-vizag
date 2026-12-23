'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LogOut, Package, Grid, LayoutDashboard, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'

export function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Categories', href: '/admin/categories', icon: Grid },
  ]

  return (
    <>
      {/* Mobile Hamburger Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md text-pine"
      >
        <Menu size={24} />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static top-0 left-0 h-full z-50 w-64 bg-white border-r border-[var(--line)] flex flex-col py-6
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="px-6 mb-10 flex justify-between items-center">
          <h2 className="font-serif text-2xl m-0 text-pine">Aruku<span className="text-[var(--secondary)]">Admin</span></h2>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-muted hover:text-pine">
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 flex flex-col gap-2 px-4">
          {navLinks.map((link) => {
            const Icon = link.icon
            const isActive = link.href === '/admin'
              ? pathname === '/admin'
              : pathname === link.href || pathname?.startsWith(link.href + '/')
            return (
              <Link 
                key={link.name}
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className={`flex items-center px-4 py-3 w-full font-sans font-medium rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-[var(--pine)] text-white' 
                    : 'text-[var(--pine)] hover:bg-[var(--cream)]'
                }`}
              >
                <Icon size={18} className={`mr-3 ${isActive ? 'text-white' : 'text-[var(--muted)]'}`} /> {link.name}
              </Link>
            )
          })}
        </nav>
        
        <div className="px-6 mt-auto">
          <form action="/auth/signout" method="post">
            <button className="flex items-center w-full justify-start text-alert hover:bg-[#ffeeee] px-4 py-3 rounded-lg font-medium transition-colors">
              <LogOut size={18} className="mr-3" /> Sign out
            </button>
          </form>
        </div>
      </aside>
    </>
  )
}
