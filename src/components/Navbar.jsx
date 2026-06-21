import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Sun, Moon, Menu, X } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // When scrolled: white bg → charcoal text
  // When over hero: transparent → white text
  const onHero = !scrolled

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 dark:bg-charcoal/95 backdrop-blur-md shadow-lg shadow-black/8'
            : 'bg-gradient-to-b from-black/40 to-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
              <img
                src="/img/logo.png"
                alt="The Glow Lab"
                className="w-10 h-10 rounded-full object-cover group-hover:scale-110 transition-transform duration-300 shadow-md ring-1 ring-gold-400/30"
              />
              <div className="leading-tight">
                <p className={`font-display text-xl font-light tracking-wide transition-colors duration-300 leading-none ${
                  onHero ? 'text-white' : 'text-charcoal dark:text-white'
                }`}>
                  The Glow Lab
                </p>
                <p className="text-[9px] font-medium tracking-[0.2em] text-gold-400 uppercase mt-0.5">Wellness and Aesthetics</p>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => {
                    const base = 'px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300'
                    if (onHero) {
                      return `${base} ${
                        isActive
                          ? 'bg-white/20 text-white backdrop-blur-sm ring-1 ring-white/30'
                          : 'text-white/85 hover:text-white hover:bg-white/15'
                      }`
                    }
                    return `${base} ${
                      isActive
                        ? 'bg-gold-100 dark:bg-gold-900/30 text-gold-700 dark:text-gold-400'
                        : 'text-charcoal/80 dark:text-white/80 hover:text-gold-600 dark:hover:text-gold-400 hover:bg-gold-50 dark:hover:bg-gold-900/20'
                    }`
                  }}
                >
                  {label}
                </NavLink>
              ))}
            </div>

            {/* ── Right actions ── */}
            <div className="flex items-center gap-2">
              {/* Dark mode toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  onHero
                    ? 'text-white/80 hover:bg-white/15 hover:text-white'
                    : 'text-charcoal/70 dark:text-white/70 hover:bg-gold-100 dark:hover:bg-white/10'
                }`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Book Now button */}
              <Link
                to="/booking"
                className="hidden sm:inline-flex btn-primary text-sm py-2.5 px-6 shadow-lg"
              >
                Book Now
              </Link>

              {/* Mobile hamburger */}
              <button
                className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  onHero
                    ? 'text-white hover:bg-white/15'
                    : 'text-charcoal dark:text-white hover:bg-gold-100 dark:hover:bg-white/10'
                }`}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile Slide-in Menu ── */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white dark:bg-[#16213e] shadow-2xl transition-transform duration-500 flex flex-col ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Mobile menu header */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100 dark:border-white/10">
            <img
              src="/img/logo.png"
              alt="The Glow Lab"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-gold-400/30"
            />
            <div>
              <p className="font-display text-lg font-light text-charcoal dark:text-white leading-none">The Glow Lab</p>
              <p className="text-[9px] font-medium tracking-[0.2em] text-gold-500 uppercase mt-0.5">Wellness and Aesthetics</p>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="ml-auto w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-charcoal dark:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Nav links */}
          <div className="flex-1 px-4 py-4 flex flex-col gap-1 overflow-y-auto">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gold-100 dark:bg-gold-900/30 text-gold-700 dark:text-gold-400'
                      : 'text-charcoal dark:text-white/90 hover:bg-gray-50 dark:hover:bg-white/5'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Book CTA */}
          <div className="px-4 pb-8 pt-4 border-t border-gray-100 dark:border-white/10">
            <Link
              to="/booking"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full justify-center text-sm"
            >
              Book Your Appointment
            </Link>
            <p className="text-center text-xs text-gray-400 dark:text-white/30 mt-3">
              Open daily · Calamba & San Pablo City, Laguna
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
