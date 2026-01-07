'use client'

import { 
  PlayCircle, 
  ShieldCheck, 
  Zap, 
  Monitor, 
  Check, 
  Star, 
  ChevronRight,
  Award,
  Headphones,
  Wifi,
  Film,
  Tv,
  ChevronLeft
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'

// --- Types ---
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

// Logos carousel
const LOGOS = [
  "https://pulseiptv.com/wp-content/uploads/2023/05/580b57fcd9996e24bc43c529.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/apple-tv-plus-logo-1.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/fubo-tv-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/golf-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/hbo-max-logo-white.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/hulu-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/mgm-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/nba-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/nfl-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/premier-league-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/prime-video-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/showtime-logo.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/starz-logo-white.png",
  "https://pulseiptv.com/wp-content/uploads/2023/05/the-movie-channel-logo.png"
]

// VOD Images carousel
const VOD_IMAGES = [
  "https://pulseiptv.com/wp-content/uploads/2025/04/efc10d_e83995fe1b33435a982de93f05c82c29_mv2-1.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/04/efc10d_d0631c9b9c3f4be9bd6caef12c4d0694_mv2-1.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/04/efc10d_58769540c3af46e4b1b8373d25053dce_mv2-1.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/04/efc10d_82f6ea18c2494be98c46c59b9e55cf71_mv2-1.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/04/efc10d_c4763bc9523c4fc89ba4e9f22e5ce52d_mv2-1.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/04/efc10d_cf5918f2dcf64cf39fcefe135495cc43_mv2-1.webp"
]

// Testimonial images
const TESTIMONIALS = [
  "https://pulseiptv.com/wp-content/uploads/2025/05/pulse-iptv-scaled.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/05/pulse-iptv-1-scaled.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/05/pulse-iptv.--scaled.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/05/pulse-iptv.-1-1-scaled.webp",
  "https://pulseiptv.com/wp-content/uploads/2025/05/pulse-iptv-3-scaled.webp"
]

// --- Hook pour animation au scroll ---
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { 
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  return { ref, isVisible }
}

// --- Composants ---

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    {/* Effets de fond supplémentaires */}
    <div className="absolute inset-0 z-0">
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-red-900/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-green-900/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
      <div className="text-center animate-slide-in-left">
        <div className="inline-flex items-center gap-2 bg-red-950/30 border border-red-500/20 px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
          <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
          <span className="text-red-400 text-xs font-bold uppercase tracking-widest">Premium Streaming Active</span>
        </div>
        <h1 className="text-6xl lg:text-8xl font-black text-white mb-6 tracking-tighter leading-none animate-float-slow">
          DAY<span className="text-red-600">IPTV</span>
        </h1>
        <h3 className="text-3xl lg:text-4xl font-bold text-gray-100 mb-10 max-w-3xl mx-auto leading-tight">
          Your #1 Choice for Premium IPTV Services.
        </h3>
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <Link href="/price" className="bg-red-700 hover:bg-red-600 text-white font-black py-5 px-12 rounded-full transition-all shadow-2xl shadow-red-900/40 hover:scale-105 active:scale-95 text-lg uppercase tracking-wider border-2 border-red-500/30">
            SEE PRICE
          </Link>
          <Link href="/price" className="bg-green-900/30 hover:bg-green-900/40 border-2 border-green-500/30 text-green-400 font-bold py-5 px-12 rounded-full transition-all backdrop-blur-sm text-lg uppercase tracking-wider">
            GET FREE TRIAL
          </Link>
        </div>
      </div>
    </div>
  </section>
)

const Features = () => {
  const { ref, isVisible } = useScrollAnimation()
  const features = [
    { 
      icon: <Film className="w-12 h-12" />, 
      title: "Best Quality", 
      desc: "watch all your favorite series, interesting movies and channels in high quality, do not miss the opportunity, take advantage of it now!",
      color: "text-red-500"
    },
    { 
      icon: <Tv className="w-12 h-12" />, 
      title: "Premium Channels", 
      desc: "We offer more than 30,000 TV channels. And the number of channels being operated is increasing day by day The best broadcast quality of channels ever.",
      color: "text-green-500"
    },
    { 
      icon: <Film className="w-12 h-12" />, 
      title: "VOD TV - Series", 
      desc: "We have a large number of reviews and very special opinions from our valued customers. Now watch all episodes of the newly released TV series on your device",
      color: "text-red-500"
    },
  ]

  return (
    <section ref={ref} id="features" className="py-32 bg-zinc-950/80 backdrop-blur-sm border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className={`p-10 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-red-500/30 transition-all hover:-translate-y-3 group cursor-default text-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${i * 150}ms` }}>
              <div className={`${f.color} mb-6 group-hover:scale-110 transition-transform flex justify-center`}>{f.icon}</div>
              <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">{f.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed font-light">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const LogosCarousel = () => {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section ref={ref} className={`py-20 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden border-y border-white/5 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Trusted by Premium Brands</p>
        </div>
        <div className="relative">
          <div 
            className="elementor-image-carousel-wrapper swiper swiper-initialized swiper-horizontal swiper-pointer-events"
            role="region"
            aria-roledescription="carousel"
            aria-label="Image Carousel"
            dir="ltr"
          >
            <div 
              className="elementor-image-carousel swiper-wrapper"
              aria-live="off"
            >
              {LOGOS.map((logo, i) => (
                <div
                  key={i}
                  className="swiper-slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${LOGOS.length}`}
                  style={{ width: '118.333px' }}
                >
                  <figure className="swiper-slide-inner">
                    <img
                      decoding="async"
                      className="swiper-slide-image w-full h-full object-contain p-4 bg-zinc-900/30 rounded-2xl border border-white/5 hover:border-red-500/30 transition-all opacity-60 hover:opacity-100 hover:scale-110 grayscale hover:grayscale-0 backdrop-blur-sm"
                      src={logo}
                      alt={logo.split('/').pop()?.replace(/\.(png|jpg|jpeg|webp)$/i, '') || `Logo ${i + 1}`}
                      loading="lazy"
                    />
                  </figure>
                </div>
              ))}
            </div>
            <span className="swiper-notification" aria-live="assertive" aria-atomic="true"></span>
          </div>
          {/* Gradient overlays pour effet fade */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black via-black/50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black via-black/50 to-transparent z-10 pointer-events-none"></div>
        </div>
      </div>
      <style jsx>{`
        .swiper-wrapper {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .swiper-slide {
          flex-shrink: 0;
        }
        .swiper-slide-image {
          display: block;
          width: 100%;
          height: 128px;
          object-fit: contain;
        }
      `}</style>
    </section>
  )
}

const JoinSection = () => {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section ref={ref} className={`relative py-32 bg-gradient-to-br from-red-950/80 via-black/80 to-green-950/80 backdrop-blur-sm border-y border-white/5 overflow-hidden ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
      {/* Effets de fond animés */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-600/10 rounded-full blur-[150px] animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-12">
          <h6 className="text-sm font-black text-red-500 mb-6 uppercase tracking-[0.3em]">JOIN, ENJOY IT!</h6>
          <h3 className="text-4xl lg:text-6xl font-black text-white mb-8 uppercase tracking-tighter leading-tight">
            Watch What You Love,<br />
            <span className="bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">Whenever You Want</span>
          </h3>
          <p className="text-gray-300 text-xl lg:text-2xl mb-16 max-w-4xl mx-auto leading-relaxed font-light">
            Binge full seasons, blockbuster movies, kids' shows, live matches, exclusive series, and more — all at your fingertips with our complete VOD library.
          </p>
        </div>
        
        {/* Carrousel VOD - Style Swiper comme pulseiptv.com */}
        <div className="relative">
          <div 
            className="flex overflow-hidden justify-center animate-vod-scroll"
            role="region"
            aria-roledescription="carousel"
            aria-label="Image Carousel"
          >
            {[...VOD_IMAGES, ...VOD_IMAGES, ...VOD_IMAGES].map((img, i) => (
              <div
                key={i}
                className="flex-shrink-0"
                role="group"
                aria-roledescription="slide"
                style={{ width: '171.5px', marginRight: '12px' }}
              >
                <figure className="swiper-slide-inner m-0">
                  <img
                    decoding="async"
                    className="swiper-slide-image w-full h-auto rounded-2xl"
                    src={img}
                    alt="pulse iptv"
                    loading="lazy"
                  />
                </figure>
              </div>
            ))}
          </div>
        </div>
        
        {/* CTA Section */}
        <div className="mt-16 flex flex-col sm:flex-row gap-5 justify-center items-center">
          <Link 
            href="/price" 
            className="bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-black py-5 px-12 rounded-full transition-all shadow-2xl shadow-red-900/40 hover:scale-105 active:scale-95 text-lg uppercase tracking-wider border-2 border-red-400/30"
          >
            EXPLORE LIBRARY
          </Link>
          <Link 
            href="/price" 
            className="bg-green-900/30 hover:bg-green-900/40 border-2 border-green-500/30 text-green-400 font-bold py-5 px-12 rounded-full transition-all backdrop-blur-sm text-lg uppercase tracking-wider"
          >
            START STREAMING
          </Link>
        </div>
      </div>
      <style jsx>{`
        @keyframes vod-scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.333%, 0, 0); }
        }
        .animate-vod-scroll {
          animation: vod-scroll 20s linear infinite;
          display: flex;
          width: fit-content;
          transition-duration: 500ms;
        }
        .animate-vod-scroll:hover {
          animation-play-state: paused;
        }
        .swiper-slide-image {
          display: block;
          width: 100%;
          height: auto;
          object-fit: cover;
        }
      `}</style>
    </section>
  )
}

const PerfectIPTV = () => {
  const { ref, isVisible } = useScrollAnimation()
  const features = [
    "We have the best IPTV experts",
    "Ultra fast server",
    "4K, FHD, SD & HD Quality",
    "Support 24/7",
    "7-Day Money-Back Guarantee",
    "All devices compatibility"
  ]

  return (
    <section ref={ref} className={`py-32 bg-gradient-to-br from-red-950/10 via-transparent to-green-950/10 backdrop-blur-sm ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h6 className="text-sm font-black text-gray-400 mb-4 uppercase tracking-widest">DAYIPTV</h6>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-8 uppercase tracking-tight">
              You Need A Perfect IPTV ?
            </h2>
            <ul className="space-y-4 mb-10">
              {features.map((feature, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="p-1 bg-red-600/20 rounded-full text-red-500">
                    <Check className="w-5 h-5" />
                  </div>
                  <span className="text-gray-300 font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          <Link href="/price" className="inline-block bg-red-700 hover:bg-red-600 text-white font-bold py-4 px-10 rounded-full transition-all shadow-xl shadow-red-900/20">
            Buy Now
          </Link>
          </div>
          <div className="hidden lg:block"></div>
        </div>
      </div>
    </section>
  )
}

const StatsSection = () => {
  const { ref, isVisible } = useScrollAnimation()
  const stats = [
    { value: "4", suffix: "K+", label: "ACTIVE USER" },
    { value: "2,000", suffix: "", label: "SPORT CHANNELS" },
    { value: "30", suffix: "K+", label: "CHANNELS" },
    { value: "40", suffix: "K+", label: "MOVIES & TV SHOWS" },
  ]

  return (
    <section ref={ref} className={`py-20 bg-black/80 backdrop-blur-sm ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i} className={`p-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${i * 150}ms` }}>
              <div className="text-5xl font-black text-white mb-2">
                {stat.value}<span className="text-red-600">{stat.suffix}</span>
              </div>
              <p className="text-gray-500 uppercase text-sm font-bold tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Pricing = () => {
  const { ref, isVisible } = useScrollAnimation()
  return (
  <section ref={ref} id="pricing" className={`py-32 bg-black/80 backdrop-blur-sm relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-20">
        <h6 className="text-sm font-black text-gray-400 mb-4 uppercase tracking-widest">Pricing plan</h6>
        <h2 className="text-4xl lg:text-6xl font-black text-white mb-4 uppercase tracking-tight">
          We offer the video editing rates for true world-class.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-center">
        {PLANS.map((plan, i) => (
          <div 
            key={i} 
            className={`relative p-10 rounded-[40px] border transition-all duration-700 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'} ${
              plan.popular 
                ? 'bg-gradient-to-b from-red-950/20 to-black border-red-600 scale-105 z-10 shadow-2xl shadow-red-900/20' 
                : 'bg-zinc-900/30 border-white/10 hover:border-green-600/30'
            }`}
            style={{ animationDelay: `${i * 150}ms` }}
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
  )
}

const SupportSection = () => {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section ref={ref} className={`py-20 bg-zinc-950/80 backdrop-blur-sm ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h3 className="text-3xl font-black text-white mb-6 uppercase tracking-tight">
        Need Assistant for your need?
      </h3>
      <p className="text-gray-400 text-lg mb-8">
        Our Support work 24/24 and 7/7 to receive your ticket and help you for all your problems and all your questions.
      </p>
      <Link href="/price" className="inline-block bg-red-700 hover:bg-red-600 text-white font-bold py-4 px-10 rounded-full transition-all shadow-xl shadow-red-900/20">
        See offers
      </Link>
    </div>
  </section>
  )
}

const Benefits = () => {
  const { ref, isVisible } = useScrollAnimation()
  const benefits = [
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "7-Day Money-Back Guarantee",
      desc: "Your satisfaction is our top priority! That's why we offer a 7-day money back guarantee",
      color: "text-red-500"
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "4K and 8K Quality",
      desc: "4K and 8K Quality: Enjoy ultra-high-definition streaming with 4K and 8K quality.",
      color: "text-green-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "No Buffering",
      desc: "Our Channels Don't Buffer While You Are Watching",
      color: "text-red-500"
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Easy To Setup",
      desc: "If You Are An In-Experienced User Contact Us",
      color: "text-green-500"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "24/7 Support",
      desc: "Fast Support 24/7: Quick and responsive customer support available 24/7.",
      color: "text-red-500"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Satisfaction Guaranteed",
      desc: "With Our Super Quality For A Super Price We Aim Your 100% Satisfaction.",
      color: "text-green-500"
    },
  ]

  return (
    <section ref={ref} className={`py-32 bg-zinc-950/80 backdrop-blur-sm ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <div key={i} className={`p-10 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-red-500/30 transition-all hover:-translate-y-3 group cursor-default ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${i * 150}ms` }}>
              <div className={`${benefit.color} mb-6 group-hover:scale-110 transition-transform`}>{benefit.icon}</div>
              <h4 className="text-xl font-black text-white mb-3 uppercase tracking-tight">{benefit.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-light">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation()
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  return (
    <section ref={ref} className={`py-32 bg-black/80 backdrop-blur-sm relative overflow-hidden ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h6 className="text-sm font-black text-gray-400 mb-4 uppercase tracking-widest">Testimonial</h6>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 uppercase tracking-tight">
            What they say
          </h2>
        </div>
        
        <div className="relative overflow-hidden">
          <div 
            className="flex gap-12 transition-transform duration-500 ease-in-out max-w-6xl mx-auto"
            style={{ transform: `translateX(calc(-${currentIndex * (100 / 4)}% - ${currentIndex * 3}rem))` }}
          >
            {TESTIMONIALS.map((img, i) => (
              <div
                key={i}
                className={`flex-shrink-0 w-full md:w-[355px] transition-opacity duration-500 ${
                  i === currentIndex ? 'opacity-100' : 'opacity-30'
                }`}
              >
                <img src={img} alt={`Testimonial ${i}`} className="w-full h-auto rounded-2xl" loading="lazy" />
              </div>
            ))}
          </div>
          
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-red-600/80 hover:bg-red-600 text-white p-3 rounded-full transition-all z-10 shadow-lg"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-600/80 hover:bg-red-600 text-white p-3 rounded-full transition-all z-10 shadow-lg"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === currentIndex ? 'bg-red-600 w-8' : 'bg-gray-600 w-2'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black/90 text-white font-sans selection:bg-red-600 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <LogosCarousel />
        <JoinSection />
        <PerfectIPTV />
        <StatsSection />
        <Pricing />
        <SupportSection />
        <Benefits />
        <Testimonials />
      </main>
      <Footer />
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
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in-left {
          animation: slide-in-left 2s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
