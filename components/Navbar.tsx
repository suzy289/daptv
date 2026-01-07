'use client'

import { useState, useEffect } from 'react'
import { Tv, Menu, X } from 'lucide-react'
import Link from 'next/link'

type NavItem = { name: string; href: string }

const NAV_ITEMS: NavItem[] = [
  { name: 'HOME', href: '/' },
  { name: 'PRICE', href: '/price' },
  { name: 'FAQ', href: '/faq' },
  { name: 'About', href: '/about' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-red-900/30' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-red-700 to-red-900 p-2 rounded-lg shadow-lg shadow-red-900/20">
              <Tv className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white uppercase">DAY<span className="text-red-600">IPTV</span></span>
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {NAV_ITEMS.map((item) => (
                <Link key={item.name} href={item.href} className="text-gray-300 hover:text-red-500 px-3 py-2 text-sm font-medium transition-colors">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-sm border-b border-red-900/30 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <Link key={item.name} href={item.href} className="text-gray-300 block px-3 py-2 text-base font-medium hover:bg-red-900/20" onClick={() => setIsOpen(false)}>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

