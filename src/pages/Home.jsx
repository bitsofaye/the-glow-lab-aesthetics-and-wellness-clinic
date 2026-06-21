import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react'
import { promos } from '../data/services'
import { testimonials } from '../data/testimonials'
import AnimatedSection from '../components/AnimatedSection'

const tickerItems = [
  '✦ Gluta Drip from ₱1,800',
  '✦ Diamond Peel from ₱600',
  '✦ Botox · Fillers · Thread Lift',
  '✦ 2 Branches Open Daily',
  '✦ Doctor-Led Treatments',
  '✦ Sclerotherapy Available',
  '✦ Book Now — Limited Slots',
]

const services = [
  { num: '01', name: 'Skin Care & Facials', desc: 'Diamond Peel · Melasma · RF Microneedling · PRP', price: 'From ₱300', slug: 'facials' },
  { num: '02', name: 'IV Drip Therapy', desc: 'Gluta Drip · Premium Brightening · Immunity Boost', price: 'From ₱1,800', slug: 'iv-drips' },
  { num: '03', name: 'Injectables & Lifts', desc: 'Botox · Fillers · Thread Lift · Hiko · Profhilo', price: 'From ₱3,500', slug: 'injectables' },
  { num: '04', name: 'Slimming & Body', desc: 'Ultrasound Cavitation · RF Sculpting · Lipo Injection', price: 'From ₱1,200', slug: 'slimming' },
  { num: '05', name: 'Sclerotherapy', desc: 'Spider Vein · Varicose Vein · Foam Sclerotherapy', price: 'From ₱2,500', slug: 'sclerotherapy' },
  { num: '06', name: 'Hyperhidrosis Treatment', desc: 'Botox for excessive sweating — underarms, palms & feet', price: 'From ₱8,000', slug: 'injectables' },
]

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(i => (i + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      {/* ─── HERO ────────────────────────────────────────────────── */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ minHeight: '88vh', background: 'linear-gradient(135deg, #0f0818 0%, #0e0a14 45%, #130810 100%)' }}
      >
        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-10 right-0 w-[600px] h-[600px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(224,85,99,0.10) 0%, transparent 70%)' }} />
          <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(201,151,58,0.09) 0%, transparent 65%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
        </div>

        {/* Right-side image with gradient fade */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[55%] pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=900&q=80&fit=crop"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, #0e0a14 0%, #0e0a14 20%, rgba(14,10,20,0.88) 55%, rgba(14,10,20,0.15) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-48"
            style={{ background: 'linear-gradient(to top, #0e0a14, transparent)' }} />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-14">
          <div className="grid lg:grid-cols-2 gap-10 items-end">

            {/* Left: Text */}
            <div>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-8 h-px bg-gold-400/60" />
                <span className="text-gold-400/70 text-[10px] tracking-[0.35em] uppercase font-medium">
                  Doctor-Led Aesthetic Clinic
                </span>
              </div>

              <h1
                className="font-display font-light text-white mb-6"
                style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.2rem)', lineHeight: 1.0, letterSpacing: '-0.02em' }}
              >
                Where Science<br />
                <em className="gold-text not-italic">Meets</em> Beauty.
              </h1>

              <div className="w-12 h-px bg-gold-500/40 mb-6" />

              <p className="text-white/50 text-[13px] leading-[1.85] mb-8 max-w-sm font-light">
                Affordable luxury. Doctor-led aesthetics. Transformative treatments crafted for your skin — and your budget.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link to="/booking" className="btn-primary">
                  Book Appointment <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/services" className="btn-ghost-white">
                  Our Services
                </Link>
              </div>

              <div className="flex gap-7 border-t border-white/8 pt-7">
                {[
                  { n: '4.9★', l: 'Google Rating' },
                  { n: '2', l: 'Branches' },
                  { n: '1,000+', l: 'Clients Served' },
                ].map(({ n, l }) => (
                  <div key={l}>
                    <p className="font-display text-lg font-light text-white">{n}</p>
                    <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mt-0.5">{l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Floating info cards (desktop) */}
            <div className="hidden lg:flex flex-col items-end gap-3 pb-6">
              <div className="bg-white/[0.07] backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4">
                <p className="text-white/40 text-[10px] tracking-widest uppercase mb-1">Established</p>
                <p className="font-display text-3xl text-white font-light">2019</p>
              </div>
              <div className="bg-gradient-to-br from-gold-500 to-gold-700 rounded-2xl px-6 py-4 shadow-xl shadow-gold-900/30">
                <p className="text-white/75 text-[10px] tracking-widest uppercase mb-1">All Treatments By</p>
                <p className="text-white text-sm font-medium tracking-wide">Certified Doctors</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TICKER ──────────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 overflow-hidden py-3">
        <div className="marquee-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="text-[#0e0a14] text-[11px] font-medium tracking-[0.18em] px-8 whitespace-nowrap flex-shrink-0 uppercase">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ─── BRAND STATEMENT ─────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white dark:bg-charcoal">
        <AnimatedSection className="max-w-7xl mx-auto">
          <div className="h-px bg-gradient-to-r from-transparent via-gold-400/35 to-transparent mb-12" />
          <p
            className="font-display text-center text-ink/75 dark:text-white/75 font-light leading-[1.2]"
            style={{ fontSize: 'clamp(1.7rem, 4vw, 3rem)', letterSpacing: '-0.01em' }}
          >
            "Affordable luxury. Doctor-led results.<br />
            <em className="gold-text not-italic">Everyone deserves to glow.</em>"
          </p>
          <div className="h-px bg-gradient-to-r from-transparent via-gold-400/35 to-transparent mt-12" />
        </AnimatedSection>
      </section>

      {/* ─── SERVICES LIST ───────────────────────────────────────── */}
      <section className="pb-28 px-4 bg-white dark:bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <p className="section-label mb-4">Treatments</p>
              <h2 className="section-title">What We Offer</h2>
            </div>
            <Link to="/services" className="btn-outline shrink-0">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>

          <div className="divide-y divide-ink/5 dark:divide-white/5">
            {services.map(({ num, name, desc, price, slug }, i) => (
              <AnimatedSection key={num} delay={i * 40}>
                <Link
                  to={`/services#${slug}`}
                  className="group flex items-center gap-5 sm:gap-8 py-6 hover:pl-3 transition-all duration-300"
                >
                  <span className="font-display text-xs text-gold-400/25 dark:text-gold-600/30 font-light w-6 flex-shrink-0">
                    {num}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl sm:text-2xl font-light text-ink dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors duration-300">
                      {name}
                    </h3>
                    <p className="text-ink/35 dark:text-white/30 text-xs font-light mt-0.5 hidden sm:block">{desc}</p>
                  </div>
                  <span className="text-ink/35 dark:text-white/35 text-sm font-light hidden sm:block flex-shrink-0">
                    {price}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-ink/10 dark:border-white/10 flex items-center justify-center text-ink/25 dark:text-white/25 group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-white transition-all duration-300 flex-shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY US / FEATURE ────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f0818 0%, #0e0a14 50%, #130810 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(224,85,99,0.07) 0%, transparent 65%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(201,151,58,0.07) 0%, transparent 65%)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Image composition */}
            <AnimatedSection>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80&fit=crop"
                    alt="The Glow Lab clinic"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                </div>

                {/* Overlapping second image */}
                <div className="absolute -right-6 -bottom-8 w-44 h-56 rounded-2xl overflow-hidden border-4 border-[#0e0a14] shadow-2xl hidden sm:block">
                  <img
                    src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=300&q=80&fit=crop"
                    alt="Facial treatment"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Rating badge */}
                <div className="absolute -left-5 top-10 bg-white/[0.08] backdrop-blur-xl border border-white/12 rounded-xl p-4">
                  <p className="text-white/45 text-[9px] tracking-widest uppercase mb-2">Avg. Rating</p>
                  <p className="font-display text-3xl text-white font-light leading-none">4.9</p>
                  <div className="flex gap-0.5 mt-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-2.5 h-2.5 fill-gold-400 text-gold-400" />)}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Text */}
            <AnimatedSection delay={120}>
              <p className="section-label text-gold-400 mb-6">Why Choose Us</p>
              <h2 className="section-title text-white mb-1">Doctor-Led.</h2>
              <h2 className="section-title gold-text mb-8">Affordable. Real.</h2>
              <p className="text-white/50 text-sm leading-[1.9] font-light mb-12 max-w-md">
                Beautiful skin is not a privilege. At The Glow Lab, every treatment is personally administered by certified doctors — not just technicians — at prices that make world-class aesthetics accessible to all.
              </p>

              <div className="space-y-0 mb-12 divide-y divide-white/6">
                {[
                  { n: '01', title: 'Doctor-Certified', desc: 'All treatments by licensed medical professionals.' },
                  { n: '02', title: 'Affordable Pricing', desc: 'Premium-quality results, accessible prices for everyone.' },
                  { n: '03', title: 'Safe & Clinical', desc: 'Medical-grade equipment and strict sterile protocols.' },
                  { n: '04', title: '2 Branches in Laguna', desc: 'Calamba City · San Pablo City — open daily.' },
                ].map(({ n, title, desc }) => (
                  <div key={n} className="flex gap-5 items-start py-5">
                    <span className="text-gold-600/35 font-display text-xs font-light pt-0.5 flex-shrink-0 w-6">{n}</span>
                    <div>
                      <p className="text-white text-sm font-medium mb-1">{title}</p>
                      <p className="text-white/40 text-xs font-light leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/about" className="btn-primary">Our Story <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/booking" className="btn-ghost-white">Book Now</Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── PROMOTIONS ──────────────────────────────────────────── */}
      <section className="py-28 px-4 bg-[#faf9f7] dark:bg-ink">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="flex items-end justify-between mb-16 flex-wrap gap-4">
            <div>
              <p className="section-label mb-4">Limited Time</p>
              <h2 className="section-title">Exclusive Offers</h2>
            </div>
            <Link to="/booking" className="btn-outline shrink-0">
              Claim a Deal <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>

          <div className="grid lg:grid-cols-5 gap-5">
            {/* Featured promo — left column */}
            <AnimatedSection className="lg:col-span-2">
              <div
                className="h-full flex flex-col p-8 rounded-2xl relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #0f0818 0%, #0e0a14 50%, #130810 100%)' }}
              >
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(224,85,99,0.12) 0%, transparent 65%)' }} />
                <div className="relative flex flex-col h-full">
                  <span className="text-[10px] font-medium tracking-[0.25em] text-gold-400/70 uppercase mb-6 block">
                    {promos[0]?.badge}
                  </span>
                  <h3 className="font-display text-4xl font-light text-white mb-4 leading-tight">
                    {promos[0]?.title}
                  </h3>
                  <p className="text-white/45 text-sm font-light leading-relaxed mb-8 flex-1">
                    {promos[0]?.description}
                  </p>
                  <div className="flex items-baseline gap-3 mb-8">
                    <span className="font-display text-5xl font-light gold-text">{promos[0]?.price}</span>
                    <span className="text-white/20 text-sm line-through">{promos[0]?.originalPrice}</span>
                  </div>
                  <Link to="/booking" className="btn-primary justify-center">
                    Book This Deal <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>

            {/* Remaining promos — right columns */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {promos.slice(1).map((promo, i) => (
                <AnimatedSection key={promo.title} delay={i * 60}>
                  <div className="h-full flex flex-col p-6 rounded-2xl border border-gold-100/70 dark:border-white/7 hover:border-gold-300 dark:hover:border-gold-700/40 hover:shadow-lg transition-all duration-400 bg-white dark:bg-white/[0.02]">
                    <span className="text-[9px] font-medium tracking-[0.2em] text-gold-500/70 uppercase mb-4 block">
                      {promo.badge}
                    </span>
                    <h3 className="font-display text-xl font-light text-ink dark:text-white mb-2">{promo.title}</h3>
                    <p className="text-ink/40 dark:text-white/40 text-xs font-light leading-relaxed mb-5 flex-1">
                      {promo.description}
                    </p>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="font-display text-2xl font-light text-gold-600 dark:text-gold-400">{promo.price}</span>
                      <span className="text-xs text-ink/22 dark:text-white/22 line-through">{promo.originalPrice}</span>
                    </div>
                    <Link
                      to="/booking"
                      className="flex items-center gap-1.5 text-[11px] text-ink/35 dark:text-white/35 hover:text-gold-600 dark:hover:text-gold-400 font-medium tracking-wider uppercase transition-colors"
                    >
                      Book Now <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ────────────────────────────────────────── */}
      <section className="py-28 px-4 bg-white dark:bg-charcoal overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-20">
            <p className="section-label justify-center mb-5">Client Stories</p>
            <h2 className="section-title mb-1">Real Clients.</h2>
            <h2 className="section-title gold-text">Real Results.</h2>
          </AnimatedSection>

          {/* Single rotating testimonial */}
          <div className="relative" style={{ minHeight: '240px' }}>
            {testimonials.map((rev, i) => (
              <div
                key={rev.name}
                className={`absolute inset-0 flex flex-col items-center text-center transition-all duration-700 ${
                  i === activeTestimonial
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6 pointer-events-none'
                }`}
              >
                <div className="flex gap-0.5 justify-center mb-7">
                  {[...Array(rev.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p
                  className="font-display font-light text-ink dark:text-white leading-[1.45] mb-8 max-w-3xl"
                  style={{ fontSize: 'clamp(1.35rem, 3vw, 2rem)', letterSpacing: '-0.01em' }}
                >
                  "{rev.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                    {rev.avatar}
                  </div>
                  <div className="text-left">
                    <p className="text-ink dark:text-white text-sm font-medium">{rev.name}</p>
                    <p className="text-ink/40 dark:text-white/35 text-xs">{rev.location} · {rev.service}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dot navigation */}
          <div className="flex justify-center gap-2 mt-32">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === activeTestimonial
                    ? 'w-8 h-2 bg-gold-500'
                    : 'w-2 h-2 bg-ink/12 dark:bg-white/15 hover:bg-gold-400/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── LOCATIONS ───────────────────────────────────────────── */}
      <section className="py-28 px-4 bg-[#faf9f7] dark:bg-ink">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-16">
            <p className="section-label mb-5">Find Us</p>
            <h2 className="section-title">
              2 Branches,<br />
              <em className="gold-text not-italic">One Standard.</em>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-px bg-gold-100/60 dark:bg-white/5 rounded-2xl overflow-hidden max-w-3xl mx-auto">
            {[
              { city: 'Calamba', province: 'Laguna', hours: '10:00 AM – 9:00 PM', phone: '+63 917 184 5931', note: 'Main Branch' },
              { city: 'San Pablo City', province: 'Laguna', hours: '10:00 AM – 9:00 PM', phone: '+63 917 162 4446', note: '' },
            ].map((b, i) => (
              <AnimatedSection key={b.city} delay={i * 80}>
                <div className="flex flex-col p-10 bg-white dark:bg-ink hover:bg-gold-50/40 dark:hover:bg-white/[0.025] transition-colors duration-300 h-full">
                  {b.note
                    ? <span className="text-[9px] text-gold-500 font-medium tracking-[0.25em] uppercase mb-4">{b.note}</span>
                    : <span className="mb-4 h-4" />
                  }
                  <p className="text-ink/30 dark:text-white/30 text-[10px] tracking-[0.25em] uppercase mb-2">{b.province}</p>
                  <h3
                    className="font-display font-light text-ink dark:text-white mb-8"
                    style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', lineHeight: 1 }}
                  >
                    {b.city}
                  </h3>
                  <div className="mt-auto space-y-2 pt-6 border-t border-ink/6 dark:border-white/6">
                    <p className="text-ink/45 dark:text-white/45 text-xs font-light">{b.hours}</p>
                    <a
                      href={`tel:${b.phone.replace(/\s/g, '')}`}
                      className="text-gold-600 dark:text-gold-400 text-sm font-medium hover:text-gold-700 transition-colors block"
                    >
                      {b.phone}
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-10 text-center">
            <Link to="/about" className="btn-outline">
              Get Directions <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── FINAL CTA ───────────────────────────────────────────── */}
      <section className="relative py-40 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1400&q=80&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(15,8,24,0.96) 0%, rgba(14,10,20,0.90) 50%, rgba(19,8,16,0.92) 100%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(201,151,58,0.06) 0%, transparent 60%)' }} />
        </div>

        <AnimatedSection className="relative max-w-2xl mx-auto text-center">
          <p className="section-label justify-center text-gold-400 mb-8">Begin Your Journey</p>
          <h2
            className="font-display font-light text-white mb-3"
            style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: 1.05, letterSpacing: '-0.01em' }}
          >
            Your Best Skin Is
          </h2>
          <h2
            className="font-display font-light gold-text mb-10"
            style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: 1.05, letterSpacing: '-0.01em' }}
          >
            One Visit Away.
          </h2>
          <p className="text-white/40 text-sm font-light leading-relaxed mb-12 max-w-sm mx-auto">
            Let our doctors design a treatment plan tailored to you. Book a consultation at either of our 2 branches in Laguna.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/booking" className="btn-primary">
              Book Your Appointment <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="btn-ghost-white">Contact Us</Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  )
}
