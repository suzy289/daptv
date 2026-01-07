'use client'

import { Check } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

type Plan = { name: string; price: string; duration: string; discount: string; features: string[]; popular?: boolean }

const PLANS: Plan[] = [
  {
    name: "1 Month",
    price: "20",
    duration: "1 Month",
    discount: "SAVE 9%",
    features: [
      "Instant Activation!",
      "Free update (TVs and VODs)",
      "Fast & Stable",
      "Always Uptime Server",
      "4K, UHD, FHD, HD, Channels",
      "Support All Device",
      "24/7 Live Chat Support"
    ]
  },
  {
    name: "3 Months",
    price: "35",
    duration: "3 Months",
    discount: "SAVE 23%",
    features: [
      "Instant Activation!",
      "Free update (TVs and VODs)",
      "Fast & Stable",
      "Always Uptime Server",
      "4K, UHD, FHD, HD, Channels",
      "Support All Device",
      "24/7 Live Chat Support"
    ],
    popular: true
  },
  {
    name: "6 Months",
    price: "45",
    duration: "6 Months",
    discount: "SAVE 49%",
    features: [
      "Instant Activation!",
      "Free update (TVs and VODs)",
      "Fast & Stable",
      "Always Uptime Server",
      "4K, UHD, FHD, HD, Channels",
      "Support All Device",
      "24/7 Live Chat Support"
    ]
  },
  {
    name: "12 Months",
    price: "65",
    duration: "12 Months",
    discount: "SAVE 62%",
    features: [
      "Instant Activation!",
      "Free update (TVs and VODs)",
      "Fast & Stable",
      "Always Uptime Server",
      "4K, UHD, FHD, HD, Channels",
      "Support All Device",
      "24/7 Live Chat Support"
    ]
  }
]

export default function PricePage() {
  return (
    <div className="min-h-screen bg-black/90 text-white font-sans selection:bg-red-600 selection:text-white">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center pt-20 overflow-hidden bg-black/90">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-red-900/20 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-green-900/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 text-center">
            <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 tracking-tight animate-float-slow">
              Pricing <span className="text-red-600">Plan</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We offer the video editing rates for true world-class.
            </p>
          </div>
          <style jsx>{`
            @keyframes float-slow {
              0%, 100% {
                transform: translateY(0px);
              }
              50% {
                transform: translateY(-20px);
              }
            }
            .animate-float-slow {
              animation: float-slow 6s ease-in-out infinite;
            }
          `}</style>
        </section>

        {/* Pricing Section */}
        <section className="py-32 bg-zinc-950/80 backdrop-blur-sm relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-center">
              {PLANS.map((plan, i) => (
                <div 
                  key={i} 
                  className={`relative p-10 rounded-[40px] border transition-all duration-700 ${
                    plan.popular 
                      ? 'bg-gradient-to-b from-red-950/20 to-black border-red-600 scale-105 z-10 shadow-2xl shadow-red-900/20' 
                      : 'bg-zinc-900/30 border-white/10 hover:border-green-600/30'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-[0.2em] shadow-lg">
                      POPULAR
                    </span>
                  )}
                  <div className="mb-10 text-center">
                    <h3 className="text-xl font-black text-gray-400 mb-2 uppercase tracking-widest">{plan.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">High Performance Server</p>
                    <div className="flex items-start justify-center gap-1 mb-2">
                      <span className="text-sm font-bold text-red-500 mt-2">€</span>
                      <span className="text-7xl font-black text-white tracking-tighter">{plan.price}</span>
                    </div>
                    <p className="text-green-500 text-xs font-bold uppercase tracking-widest">{plan.discount}</p>
                  </div>
                  <ul className="space-y-5 mb-12">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-4 text-gray-400">
                        <div className={`p-1 rounded-full ${plan.popular ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-medium">{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/price" className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all block text-center ${
                    plan.popular 
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-xl shadow-red-900/30' 
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}>
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Support Section */}
        <section className="py-20 bg-black/80 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tight">
              Need Assistant for your need?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Our Support work 24/24 and 7/7 to receive your ticket and help you for all your problems and all your questions.
            </p>
            <Link href="/price" className="inline-block bg-red-700 hover:bg-red-600 text-white font-bold py-4 px-10 rounded-full transition-all shadow-xl shadow-red-900/20">
              See offers
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

