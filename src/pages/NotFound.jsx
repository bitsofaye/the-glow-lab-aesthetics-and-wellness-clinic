import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-charcoal via-[#16213e] to-charcoal relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-blush-400/10 blur-3xl pointer-events-none" />

      <div className="relative text-center max-w-lg">
        {/* Icon */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-8 shadow-xl animate-float">
          <Sparkles className="w-12 h-12 text-white" />
        </div>

        {/* 404 */}
        <p className="text-8xl font-bold gold-text mb-4 leading-none">404</p>

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-white/60 leading-relaxed mb-10">
          The page you're looking for seems to have had a glow-up and moved. Let us take you back to something beautiful.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="btn-primary">
            Back to Home
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/services" className="btn-outline border-white/30 text-white hover:bg-white/10">
            View Services
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[
            { to: '/booking', label: 'Book Appointment' },
            { to: '/gallery', label: 'Gallery' },
            { to: '/about', label: 'About Us' },
            { to: '/contact', label: 'Contact' },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="text-white/50 hover:text-gold-400 text-sm transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
