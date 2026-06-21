import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import { serviceCategories, promos } from '../data/services'
import AnimatedSection from '../components/AnimatedSection'

function ServiceCard({ service }) {
  return (
    <div className="group flex items-start gap-4 p-5 rounded-xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-gold-200 dark:hover:border-gold-700 hover:shadow-lg transition-all duration-300">
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 className="font-semibold text-charcoal dark:text-white text-sm mb-1 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">{service.name}</h4>
            {service.badge && (
              <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-gold-100 dark:bg-gold-900/40 text-gold-700 dark:text-gold-400 font-semibold mb-1">
                {service.badge}
              </span>
            )}
            <p className="text-gray-500 dark:text-white/50 text-xs leading-relaxed">{service.description}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-gold-600 dark:text-gold-400 font-bold text-base">{service.price}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = activeTab === 'all'
    ? serviceCategories
    : serviceCategories.filter(c => c.id === activeTab)

  const searchFiltered = search
    ? filtered.map(cat => ({
        ...cat,
        services: cat.services.filter(s =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.description.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter(cat => cat.services.length > 0)
    : filtered

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash) setActiveTab(hash)
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-24 px-4 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0f0818 0%, #0e0a14 45%, #130810 100%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,151,58,0.09) 0%, transparent 65%)' }} />
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(224,85,99,0.08) 0%, transparent 65%)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-8 h-px bg-gold-500/60" />
            <p className="text-gold-400/80 text-[11px] font-medium tracking-[0.3em] uppercase">Doctor-Led Treatments</p>
            <div className="w-8 h-px bg-gold-500/60" />
          </div>
          <h1 className="font-display font-light text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', lineHeight: 1.0, letterSpacing: '-0.01em' }}>
            Our <em className="gold-text not-italic">Services</em>
          </h1>
          <p className="text-white/45 max-w-md mx-auto text-sm leading-[1.9] font-light mb-12">
            Every treatment is performed by certified doctors using premium equipment. Affordable luxury you can trust.
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35" />
            <input
              type="text"
              placeholder="Search treatments..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-5 py-3.5 rounded-full bg-white/[0.07] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold-500/50 transition-colors backdrop-blur-sm"
            />
          </div>
        </div>
      </section>

      {/* Category tabs */}
      <div className="sticky top-20 z-30 bg-white/95 dark:bg-charcoal/95 backdrop-blur-md border-b border-gray-100 dark:border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setActiveTab('all')}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === 'all' ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-white shadow-md' : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white/70 hover:bg-gold-50 dark:hover:bg-white/20'}`}
            >
              All Services
            </button>
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${activeTab === cat.id ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-white shadow-md' : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white/70 hover:bg-gold-50 dark:hover:bg-white/20'}`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services list */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-charcoal min-h-screen">
        <div className="max-w-7xl mx-auto">
          {searchFiltered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-gray-500 dark:text-white/50 text-lg">No services found for "{search}"</p>
            </div>
          ) : (
            <div className="space-y-16">
              {searchFiltered.map(cat => (
                <AnimatedSection key={cat.id} id={cat.id}>
                  <div className="bg-white dark:bg-white/5 rounded-3xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm">
                    {/* Category header */}
                    <div className="p-8 border-b border-gray-100 dark:border-white/10 bg-gradient-to-r from-gold-50 to-champagne/30 dark:from-white/5 dark:to-transparent">
                      <div className="flex items-center gap-4">
                        <span className="text-4xl">{cat.icon}</span>
                        <div>
                          <h2 className="text-2xl font-bold text-charcoal dark:text-white mb-1">{cat.name}</h2>
                          <p className="text-gray-500 dark:text-white/60 text-sm">{cat.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* Services grid */}
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {cat.services.map(svc => (
                        <ServiceCard key={svc.name} service={svc} />
                      ))}
                    </div>

                    <div className="px-8 pb-8">
                      <Link
                        to="/booking"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gold-600 dark:text-gold-400 hover:gap-3 transition-all"
                      >
                        Book a {cat.name.split('&')[0].trim()} treatment <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promos section */}
      <section className="py-24 px-4 bg-gradient-to-br from-gold-50 to-champagne/30 dark:from-[#16213e] dark:to-charcoal">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="section-subtitle mb-3">Limited Time</p>
            <h2 className="section-title mb-4">Current Promotions</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {promos.map(promo => (
              <AnimatedSection key={promo.title}>
                <div className={`luxury-card p-6 bg-gradient-to-br ${promo.color} h-full flex flex-col`}>
                  <span className="text-xs font-bold mb-3 text-charcoal/60 dark:text-white/60">{promo.badge}</span>
                  <h3 className="font-bold text-charcoal dark:text-white text-lg mb-2">{promo.title}</h3>
                  <p className="text-gray-500 dark:text-white/60 text-xs leading-relaxed mb-4 flex-1">{promo.description}</p>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-xl font-bold text-gold-600 dark:text-gold-400">{promo.price}</span>
                    <span className="text-sm text-gray-400 line-through">{promo.originalPrice}</span>
                  </div>
                  <Link to="/booking" className="block text-center py-2.5 rounded-xl bg-charcoal dark:bg-white text-white dark:text-charcoal text-sm font-semibold hover:opacity-90 transition-opacity">
                    Book Now
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-white dark:bg-charcoal text-center">
        <AnimatedSection className="max-w-xl mx-auto">
          <p className="section-subtitle mb-4">Ready to Glow?</p>
          <h2 className="section-title mb-6">Book Your Treatment Today</h2>
          <p className="text-gray-500 dark:text-white/60 mb-8">Not sure which treatment is right for you? Our doctors will create a personalised plan during your consultation.</p>
          <Link to="/booking" className="btn-primary">
            Book an Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </section>
    </>
  )
}
