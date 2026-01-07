'use client'

import { Check, Tv, Film, Globe, Zap, Headphones } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

const features = [
  {
    icon: <Tv className="w-8 h-8" />,
    title: "20,000+ Live Channels from Around the World",
    color: "text-red-500"
  },
  {
    icon: <Film className="w-8 h-8" />,
    title: "100,000+ VOD (Movies & Series) Updated Daily",
    color: "text-green-500"
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Compatible with All Devices: Android, iOS, Firestick, Smart TVs, MAG, Enigma2 & More",
    color: "text-red-500"
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Anti-Freeze Technology & Fast Streaming",
    color: "text-green-500"
  },
  {
    icon: <Headphones className="w-8 h-8" />,
    title: "24/7 Support & Free Trial Available",
    color: "text-red-500"
  },
  {
    icon: <Check className="w-8 h-8" />,
    title: "No Hidden Fees or Long-Term Contract",
    color: "text-green-500"
  }
]

export default function AboutPage() {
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
              About <span className="text-red-600">DAYIPTV</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Premium Live TV & On-Demand Streaming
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

        {/* About Content */}
        <section className="py-32 bg-zinc-950/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-16">
                <h2 className="text-4xl font-black text-white mb-8 uppercase tracking-tight">
                  Welcome to <span className="text-red-600">DAYIPTV</span> – Your Ultimate Streaming Solution
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  DAYIPTV delivers fast, reliable streaming with 20,000+ live channels and 100,000+ movies and series. Works on all devices with HD, FHD, and 4K quality. Experience the future of television with our premium IPTV service.
                </p>
                <p className="text-gray-400 text-lg leading-relaxed">
                  We are committed to providing the best streaming experience with cutting-edge technology, exceptional customer support, and a vast library of content updated daily. Join thousands of satisfied customers worldwide.
                </p>
              </div>

              <div className="mb-16">
                <h3 className="text-3xl font-black text-white mb-10 uppercase tracking-tight">
                  Why Choose <span className="text-red-600">DAYIPTV</span>?
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-6 p-6 bg-zinc-900/50 rounded-3xl border border-white/5 hover:border-red-500/30 transition-all"
                    >
                      <div className={`${feature.color} flex-shrink-0`}>
                        {feature.icon}
                      </div>
                      <p className="text-gray-300 font-medium leading-relaxed">
                        {feature.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-950/30 to-green-950/30 p-10 rounded-3xl border border-red-900/20">
                <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">
                  Our Mission
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  At DAYIPTV, our mission is to revolutionize the way people consume television content. We strive to provide the most comprehensive, reliable, and affordable IPTV service that brings the world's best entertainment to your fingertips.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  With our state-of-the-art infrastructure, dedicated support team, and commitment to excellence, we ensure that every customer enjoys a seamless streaming experience. Whether you're watching live sports, catching up on your favorite shows, or exploring new content, DAYIPTV is your trusted partner in entertainment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-black/80 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tight">
              Ready to Get Started?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Join thousands of satisfied customers and experience the best IPTV service available.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link
                href="/price"
                className="bg-red-700 hover:bg-red-600 text-white font-bold py-4 px-10 rounded-full transition-all shadow-xl shadow-red-900/20"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

