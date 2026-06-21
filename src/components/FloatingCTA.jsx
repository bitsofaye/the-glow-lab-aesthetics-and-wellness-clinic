import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CalendarDays, X } from 'lucide-react'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    if (dismissed) return
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [dismissed])

  // Reset dismissed state on page change
  useEffect(() => {
    setDismissed(false)
    setVisible(false)
  }, [pathname])

  // Hide on booking page itself
  if (pathname === '/booking') return null
  if (!visible || dismissed) return null

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 flex items-center gap-3 transition-all duration-500 ${
        visible && !dismissed ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      <Link
        to="/booking"
        className="flex items-center gap-2.5 px-5 py-3.5 rounded-full shadow-2xl text-white text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-gold-400/30 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #c9973a 0%, #f0ca5a 60%, #b07c28 100%)',
          boxShadow: '0 8px 32px rgba(201,151,58,0.45)',
        }}
      >
        <CalendarDays className="w-4 h-4" />
        Book Now
      </Link>
      <button
        onClick={() => setDismissed(true)}
        className="w-8 h-8 rounded-full bg-white dark:bg-charcoal shadow-lg flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors border border-gray-100 dark:border-white/10"
        aria-label="Dismiss"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
