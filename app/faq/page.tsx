'use client'

import { ChevronDown, ChevronUp } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useState } from 'react'

type FAQItem = {
  question: string
  answer: string
}

const FAQS: FAQItem[] = [
  {
    question: "What Is IPTV?",
    answer: "IPTV (Internet Protocol Television) is a system where television services are delivered using the Internet Protocol suite over a packet-switched network such as the Internet, instead of being delivered through traditional terrestrial, satellite signal, and cable television formats."
  },
  {
    question: "How does Pulse IPTV work?",
    answer: "Pulse IPTV streams live TV channels and on-demand content over the internet. You need a stable internet connection and a compatible device (Smart TV, Android Box, Firestick, etc.) to access our service."
  },
  {
    question: "What devices are compatible with Pulse IPTV?",
    answer: "Pulse IPTV works on all devices including Android, iOS, Firestick, Smart TVs, MAG, Enigma2, and more. We support all major IPTV players like IPTV Smarters, TiviMate, and others."
  },
  {
    question: "Do you offer a free trial?",
    answer: "Yes! We offer a free trial so you can test our service before committing. Contact us to get your free trial access."
  },
  {
    question: "How many channels do you offer?",
    answer: "We offer more than 30,000 TV channels from around the world, including sports, movies, news, entertainment, and more. Our channel list is constantly growing."
  },
  {
    question: "What video quality do you provide?",
    answer: "We provide multiple quality options including SD, HD, FHD, UHD, and 4K quality streams. The quality depends on the channel and your internet connection speed."
  },
  {
    question: "Is there a VOD (Video on Demand) library?",
    answer: "Yes! We have a massive VOD library with 100,000+ movies and TV series that are updated daily. You can watch your favorite content anytime."
  },
  {
    question: "What is your refund policy?",
    answer: "We offer a 7-day money-back guarantee. If you're not satisfied with our service, contact us within 7 days of purchase for a full refund."
  },
  {
    question: "How do I set up Pulse IPTV?",
    answer: "Setting up is easy! After purchase, you'll receive your login credentials. Simply download a compatible IPTV player app, enter your credentials, and start streaming. Our support team is available 24/7 to help with setup."
  },
  {
    question: "Do you offer customer support?",
    answer: "Yes! We provide 24/7 customer support via live chat, email, and WhatsApp. Our team is always ready to help you with any questions or issues."
  },
  {
    question: "Can I use Pulse IPTV on multiple devices?",
    answer: "Yes, depending on your subscription plan. Some plans allow multiple simultaneous connections. Check our pricing page for details on device limits."
  },
  {
    question: "Is Pulse IPTV legal?",
    answer: "Pulse IPTV provides access to legal streaming content. However, the legality of IPTV services depends on your location and the content you access. We recommend checking local laws and regulations in your area."
  }
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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
              Frequently Asked <span className="text-red-600">Questions</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              What Is IPTV? DAYIPTV Answers All Your FAQs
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

        {/* FAQ Section */}
        <section className="py-32 bg-zinc-950/80 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              {FAQS.map((faq, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden hover:border-red-500/30 transition-all"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full p-8 flex items-center justify-between text-left group"
                  >
                    <h3 className="text-xl font-black text-white uppercase tracking-tight pr-8">
                      {faq.question}
                    </h3>
                    <div className={`flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>
                      {openIndex === index ? (
                        <ChevronUp className="w-6 h-6 text-red-500" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-gray-400 group-hover:text-red-500" />
                      )}
                    </div>
                  </button>
                  {openIndex === index && (
                    <div className="px-8 pb-8">
                      <p className="text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 bg-black/80 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tight">
              Still have questions?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Our support team is available 24/7 to help you with any questions or concerns.
            </p>
            <a
              href="/price"
              className="inline-block bg-red-700 hover:bg-red-600 text-white font-bold py-4 px-10 rounded-full transition-all shadow-xl shadow-red-900/20"
            >
              Voir les offres
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

