'use client'

import { Tv } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-black/80 backdrop-blur-sm border-t border-red-900/20 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-red-700 p-2 rounded-lg">
                <Tv className="text-white w-6 h-6" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-white uppercase">DAY<span className="text-red-600">IPTV</span></span>
            </div>
            <p className="text-gray-500 max-w-sm mb-8 font-light leading-relaxed">
              Your #1 Choice for Premium IPTV Services. Watch all your favorite series, interesting movies and channels in high quality.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-black uppercase text-sm tracking-widest mb-8">Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link href="/terms" className="hover:text-red-500 transition-colors">Terms And Conditions</Link></li>
              <li><Link href="/refund" className="hover:text-red-500 transition-colors">Refund Policy</Link></li>
              <li><Link href="/privacy" className="hover:text-red-500 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase text-sm tracking-widest mb-8">Contact</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link href="/faq" className="hover:text-green-500 transition-colors">FAQ</Link></li>
              <li><Link href="/about" className="hover:text-green-500 transition-colors">About</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-sm">
            Copyright © {new Date().getFullYear()} DAYIPTV, All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

