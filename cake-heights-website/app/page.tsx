'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { MapPin, Phone, Star, ChevronDown, Sparkles, Clock, Award, AtSign, ArrowRight, Bike } from 'lucide-react'
import CustomCakeModal from '@/components/custom-cake-modal'

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const GALLERY = [
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110513-dP1kKAvHTQzBVaHZkimB4FkKLzTDPE.png', label: 'Designer', alt: 'Elegant tuxedo 50th birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110610-CybMKuea2Zrmfkvt0mya1grrMTHvag.png', label: 'Custom', alt: 'Indian Railways retirement cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110832-vlM7tRe13tbLdXd9OYJ9J4O2Zn3vFl.png', label: 'Designer', alt: 'Berry drip cake with inverted wine glass' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20105958-F3getuMI1fHDbRmbUCv9KZNcedttoo.png', label: 'Birthday', alt: 'Boss Baby birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110724-mbIntb21EETx4o8Zz4oEPom8umNDG7.png', label: 'Kids Theme', alt: 'Unicorn rainbow theme cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110759-n1rVS8IZH9gcq9iuJB7Ea2tum5edDM.png', label: 'Custom', alt: 'Badminton Yonex theme cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20111347-etz1bSa21hAsmBhpQeVFqR0EDsnd8F.png', label: 'Birthday', alt: 'Casino playing cards birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110820-JpzMtmGmOEIVnc7dctS08gkL5VwYuy.png', label: 'Kids Theme', alt: 'Football soccer theme birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110459-5LyNCfe62XrJkaB7LJ8bICwCqu9gLd.png', label: 'Custom', alt: 'Justice scales lawyer theme cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110530-Qf180FlA4S7fSv1p6VpTmHjs4rBwST.png', label: 'Kids Theme', alt: 'JCB construction vehicle birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110543-Cfve8dSPODemFb9t3zwnXZTfjgt7iU.png', label: 'Kids Theme', alt: 'Demon Slayer anime birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110629-cvbvXrrtiSzx5NDFO5Ur40BNH9oiA7.png', label: 'Kids Theme', alt: 'Minecraft birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110653-WMiut3c86NGAvn7zihNy9TV6WJpeUb.png', label: 'Kids Theme', alt: 'Dragon Ball Z Goku birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110715-hdexbMBsS4jxMPNxFkJb8r8xiFHcq8.png', label: 'Custom', alt: 'Soccer football player birthday cake' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-07%20110014-ZUqJc3rlhXhuMbVJ2WOGZo8dmckV1K.png', label: 'Kids Theme', alt: 'Roblox 11th birthday cake' },
]

const CATEGORIES = ['All', 'Birthday', 'Designer', 'Kids Theme', 'Custom']

const FAQS = [
  { q: 'How far in advance should I order?', a: 'We recommend placing your custom cake order at least 3–5 days in advance. For elaborate multi-tier designs, 7–10 days is ideal.' },
  { q: 'Can I customize my cake design?', a: 'Absolutely. Every cake is uniquely crafted to match your vision. Share a reference image, describe your theme, and our designers will bring it to life.' },
  { q: 'Do you deliver across Jaipur?', a: 'Yes — we deliver across Jaipur from our three locations: Gandhi Path West, Murlipura, and Mansarovar. Free delivery above ₹1500.' },
  { q: 'What flavors are available?', a: 'We offer Vanilla, Chocolate, Red Velvet, Black Forest, Butterscotch, Strawberry, Pineapple, Blueberry, Truffle, Mango, Mixed Fruit, and Lemon Zest.' },
  { q: 'Can I share a reference image?', a: 'Yes. You can upload a reference image directly in our Custom Cake Inquiry form to help our team understand your vision.' },
  { q: 'Do you make eggless cakes?', a: 'Yes, all our cakes are available in eggless variants at no extra cost.' },
]

const TESTIMONIALS = [
  { name: 'Priya Mehta', text: 'The Boss Baby cake for my son\'s first birthday was absolutely stunning. Everyone was in awe — it looked exactly like the reference we shared.', location: 'Mansarovar, Jaipur', initial: 'P' },
  { name: 'Rohit Sharma', text: 'Ordered a custom cricket-theme cake for my dad\'s retirement. The detail was incredible. Cake Heights truly creates edible art.', location: 'Murlipura, Jaipur', initial: 'R' },
  { name: 'Neha Gupta', text: 'The unicorn cake for my daughter was a dream come true. The team was so responsive and delivered on time. Highly recommended.', location: 'Gandhi Path West, Jaipur', initial: 'N' },
]

const STATS = [
  { value: '5,000+', label: 'Cakes Crafted' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '3', label: 'Locations in Jaipur' },
  { value: '100%', label: 'Eggless Available' },
]

/* ─────────────────────────────────────────────
   REVEAL WRAPPER
───────────────────────────────────────────── */
function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function Page() {
  const [modalOpen, setModalOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroImgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  const filteredGallery = activeFilter === 'All' ? GALLERY : GALLERY.filter((g) => g.label === activeFilter)

  return (
    <main className="min-h-screen bg-[#FFF8F3] text-[#2B2B2B] overflow-x-hidden">

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FFF8F3]/80 backdrop-blur-xl border-b border-[#E8D5C8]/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[68px] flex items-center justify-between">
          <div className="flex flex-col">
            <span
              className="font-serif text-[1.35rem] font-bold text-[#2B2B2B] leading-none tracking-tight"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Cake Heights
            </span>
            <span className="text-[9px] uppercase tracking-[0.28em] text-[#D4A373] font-medium mt-0.5">
              Made For Happiness
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#5C4033] tracking-wide">
            {['Gallery', 'About', 'FAQ', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group py-1"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-[#D4A373] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="group flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#D4A373]/30 active:scale-[0.97]"
            style={{ background: '#D4A373' }}
          >
            <Sparkles size={13} />
            Order Custom Cake
          </button>
        </div>
      </nav>

      {/* ── TICKER ── */}
      <div className="fixed top-[68px] left-0 right-0 z-40 bg-[#5C4033] py-2 overflow-hidden">
        <div className="flex gap-16 animate-marquee whitespace-nowrap text-[11px] font-medium tracking-[0.15em] text-[#F7E6E0]/80 uppercase">
          {[...Array(3)].map((_, n) => (
            <span key={n} className="flex gap-16 flex-shrink-0">
              {['Free Delivery Above ₹1500', 'Premium Designer Cakes', 'Freshly Made To Order', 'All Jaipur Delivery', 'Eggless Available', 'Custom Consultation'].map((t) => (
                <span key={t} className="flex items-center gap-3">
                  <span className="w-1 h-1 rounded-full bg-[#D4A373] inline-block" />
                  {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-[110px] pb-20 px-6 lg:px-10 overflow-hidden">
        {/* Subtle texture */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #F7E6E0 0%, transparent 60%)', opacity: 0.5 }} />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_1fr] gap-16 xl:gap-24 items-center">

          {/* Left — Editorial Copy */}
          <div className="relative">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[11px] uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-6 flex items-center gap-3"
            >
              <span className="w-8 h-px bg-[#D4A373]" />
              A Luxury Cake Design Studio · Jaipur
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[clamp(2.8rem,6vw,5.5rem)] font-serif font-bold text-[#2B2B2B] leading-[1.05] tracking-tight text-balance mb-7"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Every Moment{' '}
              <br />
              Deserves a{' '}
              <em className="not-italic text-[#D4A373]">Masterpiece.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-[#5C4033]/75 text-[1.05rem] leading-[1.75] mb-10 max-w-[400px] font-light"
            >
              Handcrafted designer cakes for birthdays, anniversaries, weddings, and every celebration worth remembering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <button
                onClick={() => setModalOpen(true)}
                className="group flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-[14px] font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A373]/25 hover:-translate-y-0.5 active:scale-[0.97]"
                style={{ background: '#D4A373' }}
              >
                <Sparkles size={14} />
                Design My Cake
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href="#gallery"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-[14px] font-semibold text-[#5C4033] border border-[#D4A373]/30 hover:border-[#D4A373] hover:bg-[#F7E6E0]/60 transition-all duration-300"
              >
                View Gallery
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="flex gap-8 mt-14 pt-10 border-t border-[#E8D5C8]"
            >
              {STATS.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-2xl font-bold text-[#2B2B2B]" style={{ fontFamily: 'var(--font-playfair)' }}>{s.value}</p>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[#5C4033]/60 font-medium mt-0.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Cinematic image collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative h-[540px] lg:h-[640px] hidden sm:block"
            style={{ y: heroImgY }}
          >
            {/* Main large image */}
            <div className="absolute left-0 top-0 w-[58%] h-[75%] rounded-2xl overflow-hidden shadow-2xl shadow-[#2B2B2B]/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={GALLERY[2].src} alt={GALLERY[2].alt} className="w-full h-full object-cover" />
            </div>
            {/* Top right */}
            <div className="absolute right-0 top-0 w-[38%] h-[48%] rounded-2xl overflow-hidden shadow-xl shadow-[#2B2B2B]/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={GALLERY[0].src} alt={GALLERY[0].alt} className="w-full h-full object-cover" />
            </div>
            {/* Bottom right */}
            <div className="absolute right-0 bottom-0 w-[38%] h-[46%] rounded-2xl overflow-hidden shadow-xl shadow-[#2B2B2B]/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={GALLERY[4].src} alt={GALLERY[4].alt} className="w-full h-full object-cover" />
            </div>
            {/* Bottom left accent */}
            <div className="absolute left-[42%] bottom-0 w-[14%] h-[22%] rounded-xl overflow-hidden shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={GALLERY[6].src} alt={GALLERY[6].alt} className="w-full h-full object-cover" />
            </div>
            {/* Gold pill badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -left-4 bottom-[28%] bg-[#5C4033] text-[#F7E6E0] px-4 py-2.5 rounded-xl shadow-lg text-[11px] font-semibold tracking-wide flex items-center gap-2"
            >
              <Star size={11} className="text-[#D4A373] fill-[#D4A373]" />
              Edible Art. Crafted for You.
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── MARQUEE GALLERY STRIP ── */}
      <section className="py-4 bg-[#F7E6E0]/50 border-y border-[#E8D5C8] overflow-hidden">
        <div className="flex gap-3 animate-marquee-slow">
          {[...GALLERY, ...GALLERY].map((img, i) => (
            <div key={i} className="flex-shrink-0 w-28 h-20 rounded-lg overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <Reveal className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-3 flex items-center gap-3">
                  <span className="w-8 h-px bg-[#D4A373]" />
                  Our Creations
                </p>
                <h2
                  className="text-[clamp(2rem,4.5vw,3.5rem)] font-serif font-bold text-[#2B2B2B] leading-tight text-balance"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  Cakes That Tell Your Story
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-semibold tracking-wide transition-all duration-200 border ${
                      activeFilter === cat
                        ? 'bg-[#D4A373] text-white border-[#D4A373] shadow-md shadow-[#D4A373]/20'
                        : 'bg-transparent text-[#5C4033] border-[#E8D5C8] hover:border-[#D4A373] hover:text-[#D4A373]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Masonry */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {filteredGallery.map((img, i) => (
              <motion.div
                key={img.alt}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="break-inside-avoid overflow-hidden rounded-xl group relative cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-[#2B2B2B]/0 group-hover:bg-[#2B2B2B]/45 transition-all duration-400 flex items-end p-3">
                  <span className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 text-white text-[11px] font-semibold bg-[#D4A373] px-2.5 py-1 rounded-full tracking-wide">
                    {img.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <Reveal className="text-center mt-16" delay={0.1}>
            <button
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center gap-2.5 px-9 py-4 rounded-full text-[14px] font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A373]/25 hover:-translate-y-0.5 active:scale-[0.97]"
              style={{ background: '#D4A373' }}
            >
              Commission a Cake Like These
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ── WHY US — editorial grid ── */}
      <section id="about" className="py-28 px-6 lg:px-10 bg-[#5C4033]">
        <div className="max-w-7xl mx-auto">

          <Reveal className="mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-[#D4A373]" />
              The Cake Heights Difference
            </p>
            <h2
              className="text-[clamp(2rem,4.5vw,3.75rem)] font-serif font-bold text-white leading-tight max-w-2xl text-balance"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Crafted With Love.<br />
              <em className="not-italic text-[#D4A373]">Delivered With Care.</em>
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
            {[
              { icon: <Sparkles size={20} />, title: 'Premium Ingredients', desc: 'Fresh dairy, premium chocolate, real fruit and handcrafted finishes — never frozen, never compromised.' },
              { icon: <Award size={20} />, title: 'Designed Just For You', desc: 'Every cake is personalized to match your event, theme, and vision — from a single-tier to a grand multi-tier showpiece.' },
              { icon: <Bike size={20} />, title: 'Free Delivery Above ₹1500', desc: 'Doorstep delivery available across all of Jaipur, handled with white-glove care.' },
              { icon: <Clock size={20} />, title: 'Made Fresh To Order', desc: 'Every cake is baked and decorated fresh on the day of delivery — never sitting in a display case.' },
              { icon: <Star size={20} />, title: 'Trusted By Jaipur Families', desc: 'Over 5,000 celebrations made sweeter. A 4.9-star reputation built one cake at a time.' },
              { icon: <MapPin size={20} />, title: '3 Convenient Locations', desc: 'Gandhi Path West · Murlipura · Mansarovar — always close to you.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="bg-[#5C4033] p-8 lg:p-10 h-full group hover:bg-[#4d3529] transition-colors duration-300">
                  <div className="w-11 h-11 rounded-xl bg-[#D4A373]/15 flex items-center justify-center text-[#D4A373] mb-6 group-hover:bg-[#D4A373]/25 transition-colors">
                    {item.icon}
                  </div>
                  <h3
                    className="font-serif text-[1.15rem] text-white mb-3 leading-tight"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#F7E6E0]/60 leading-[1.75] font-light">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS — editorial pull quotes ── */}
      <section className="py-28 px-6 lg:px-10 bg-[#FFF8F3]">
        <div className="max-w-7xl mx-auto">

          <Reveal className="mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-[#D4A373]" />
              Stories From Our Families
            </p>
            <h2
              className="text-[clamp(2rem,4.5vw,3.75rem)] font-serif font-bold text-[#2B2B2B] leading-tight text-balance max-w-xl"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Love From Jaipur
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <article className="flex flex-col h-full bg-white border border-[#E8D5C8] rounded-2xl p-8 lg:p-10 hover:shadow-lg hover:shadow-[#D4A373]/10 hover:-translate-y-1 transition-all duration-400">
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-6">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={13} className="text-[#D4A373] fill-[#D4A373]" />
                    ))}
                  </div>
                  {/* Quote mark */}
                  <p
                    className="text-[3rem] leading-none text-[#D4A373] font-serif mb-2 -mt-2 select-none"
                    aria-hidden="true"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    &ldquo;
                  </p>
                  <p className="text-[#2B2B2B]/80 text-[0.9rem] leading-[1.85] flex-1 font-light italic">
                    {t.text}
                  </p>
                  <div className="flex items-center gap-3 mt-8 pt-6 border-t border-[#E8D5C8]">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-bold text-white flex-shrink-0"
                      style={{ background: '#D4A373' }}
                    >
                      {t.initial}
                    </div>
                    <div>
                      <p className="font-semibold text-[#2B2B2B] text-[13px]">{t.name}</p>
                      <p className="text-[11px] text-[#5C4033]/60 tracking-wide">{t.location}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center mt-16" delay={0.15}>
            <button
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center gap-2.5 px-9 py-4 rounded-full text-[14px] font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A373]/25 hover:-translate-y-0.5 active:scale-[0.97]"
              style={{ background: '#D4A373' }}
            >
              Order Your Custom Cake
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-28 px-6 lg:px-10 bg-[#F7E6E0]/35">
        <div className="max-w-3xl mx-auto">
          <Reveal className="mb-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-[#D4A373]" />
              Questions
            </p>
            <h2
              className="text-[clamp(2rem,4vw,3.25rem)] font-serif font-bold text-[#2B2B2B] leading-tight"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              We&apos;ve Got Answers
            </h2>
          </Reveal>

          <div className="divide-y divide-[#E8D5C8]">
            {FAQS.map((faq, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between py-5 text-left group"
                  >
                    <span className="text-[0.95rem] font-semibold text-[#2B2B2B] group-hover:text-[#D4A373] transition-colors duration-200 pr-8">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-[#D4A373] flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimateHeight open={openFaq === i}>
                    <p className="pb-5 text-[0.875rem] text-[#5C4033]/75 leading-[1.8] font-light">{faq.a}</p>
                  </AnimateHeight>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / CONTACT — full-bleed editorial ── */}
      <section id="contact" className="py-28 px-6 lg:px-10 bg-[#2B2B2B]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-5 flex items-center gap-3">
                <span className="w-8 h-px bg-[#D4A373]" />
                Ready To Order?
              </p>
              <h2
                className="text-[clamp(2.2rem,5vw,4rem)] font-serif font-bold text-white leading-[1.08] text-balance mb-7"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Let&apos;s Create Something{' '}
                <em className="not-italic text-[#D4A373]">Beautiful</em>{' '}
                Together.
              </h2>
              <p className="text-[#F7E6E0]/55 text-[0.95rem] leading-[1.8] max-w-md font-light mb-10">
                Share your vision and our design team will craft a bespoke cake that makes your celebration truly unforgettable.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setModalOpen(true)}
                  className="group flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-[14px] font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A373]/30 hover:-translate-y-0.5 active:scale-[0.97]"
                  style={{ background: '#D4A373' }}
                >
                  <Sparkles size={14} />
                  Get Custom Cake Quote
                </button>
                <a
                  href="https://wa.me/917877519941"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-[14px] font-semibold text-white border border-[#25D366]/40 hover:border-[#25D366] hover:bg-[#25D366]/10 transition-all duration-300"
                >
                  <WhatsAppIcon size={16} />
                  Order On WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                {/* Contact card */}
                <div className="col-span-2 bg-[#F7E6E0]/8 border border-white/10 rounded-2xl p-7 flex flex-col gap-6">
                  {[
                    { icon: <MapPin size={15} />, label: 'Find Us', value: 'Gandhi Path West · Murlipura · Mansarovar, Jaipur' },
                    { icon: <Phone size={15} />, label: 'Call Us', value: '+91 7877519941', href: 'tel:+917877519941' },
                    { icon: <AtSign size={15} />, label: 'Instagram', value: '@cake_heights' },
                  ].map((c) => (
                    <div key={c.label} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-[#D4A373]/15 flex items-center justify-center text-[#D4A373] flex-shrink-0 mt-0.5">
                        {c.icon}
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#F7E6E0]/40 font-medium mb-0.5">{c.label}</p>
                        {c.href ? (
                          <a href={c.href} className="text-[#F7E6E0] text-[0.875rem] font-medium hover:text-[#D4A373] transition-colors">{c.value}</a>
                        ) : (
                          <p className="text-[#F7E6E0] text-[0.875rem] font-medium">{c.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                {/* Two cake thumb cards */}
                {[GALLERY[0], GALLERY[2]].map((img) => (
                  <div key={img.alt} className="rounded-xl overflow-hidden h-32">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#E8D5C8]/40 py-8 px-6 lg:px-10 bg-[#2B2B2B]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-[#F7E6E0]/30 tracking-wide">
            © {new Date().getFullYear()} Cake Heights · Made For Happiness · Jaipur, India
          </p>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={11} className="text-[#D4A373] fill-[#D4A373]" />
            ))}
            <span className="text-[11px] text-[#F7E6E0]/40 ml-2">4.9 · 500+ Reviews</span>
          </div>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP ── */}
      <a
        href="https://wa.me/917877519941"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-5 z-40 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:shadow-[#25D366]/40 active:scale-95"
        style={{ background: '#25D366' }}
      >
        <WhatsAppIcon size={24} />
      </a>

      {/* ── MODAL ── */}
      <CustomCakeModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  )
}

/* ── Animated FAQ height ── */
function AnimateHeight({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      style={{ overflow: 'hidden' }}
    >
      {children}
    </motion.div>
  )
}

/* ── WhatsApp SVG ── */
function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      role="img"
      aria-label="WhatsApp"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
