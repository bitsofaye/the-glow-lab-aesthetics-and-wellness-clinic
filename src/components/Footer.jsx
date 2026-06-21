import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { FacebookIcon, InstagramIcon, YoutubeIcon, TikTokIcon } from './SocialIcons'

const branches = [
  { city: 'Calamba, Laguna', address: '2/F Unit 2 Andenson Bldg 3, Brgy Parian, Calamba City', phone: '+63 917 184 5931', hours: '10:00 AM – 9:00 PM' },
  { city: 'San Pablo City, Laguna', address: 'Unit 3&4 Primea Bldg., Hilario Batralo St., Brgy. San Roque', phone: '+63 917 162 4446', hours: '10:00 AM – 9:00 PM' },
]

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/booking', label: 'Book Appointment' },
  { to: '/contact', label: 'Contact' },
]

const socialLinks = [
  { icon: FacebookIcon, label: 'Facebook', href: 'https://www.facebook.com/p/The-Glow-Lab-Aesthetic-and-Wellness-Clinic-Calamba-Laguna-100063787405122/' },
  { icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/theglowlabcalamba/' },
  { icon: YoutubeIcon, label: 'YouTube', href: 'https://youtube.com' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal dark:bg-black text-white">
      {/* Gold accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500" />

      {/* CTA Banner */}
      <div className="relative overflow-hidden py-12 px-4 text-center bg-gradient-to-r from-charcoal via-[#16213e] to-charcoal">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-1/4 w-32 h-32 rounded-full bg-gold-400 blur-3xl" />
          <div className="absolute bottom-4 right-1/4 w-40 h-40 rounded-full bg-blush-300 blur-3xl" />
        </div>
        <p className="section-subtitle text-gold-400 mb-3">Ready to Glow?</p>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
          Your Transformation Starts Here
        </h3>
        <Link
          to="/booking"
          className="btn-primary"
        >
          Book Your Appointment
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/img/logo.png"
                alt="The Glow Lab"
                className="w-10 h-10 rounded-full object-cover ring-1 ring-gold-400/30"
              />
              <div>
                <p className="text-lg font-display font-light text-white leading-none">The Glow Lab</p>
                <p className="text-[9px] font-medium tracking-[0.2em] text-gold-400 uppercase mt-0.5">Wellness and Aesthetics</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Affordable luxury, doctor-led aesthetics. We believe everyone deserves to glow beyond beauty.
            </p>
            <p className="text-white/50 text-xs flex items-center gap-1.5 mb-2">
              <Mail className="w-3.5 h-3.5 text-gold-400" />
              theglowlab.main@gmail.com
            </p>
            <div className="flex gap-3 mt-5">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@theglowlab.sanpablocity"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-white/60 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500 group-hover:w-3 transition-all duration-300" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">Our Services</h4>
            <ul className="space-y-2.5">
              {['Skin Care & Facials', 'IV Drip Therapy', 'Injectables & Lifts', 'Slimming & Body', 'Sclerotherapy', 'Hyperhidrosis Treatment'].map(s => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-white/60 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500 group-hover:w-3 transition-all duration-300" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">Our Branches</h4>
            <div className="space-y-5">
              {branches.map(b => (
                <div key={b.city} className="group">
                  <p className="text-gold-400 text-xs font-semibold uppercase tracking-wide mb-1">{b.city}</p>
                  <p className="text-white/60 text-xs leading-relaxed flex gap-1.5 mb-1">
                    <MapPin className="w-3 h-3 text-gold-500 mt-0.5 flex-shrink-0" />
                    {b.address}
                  </p>
                  <a href={`tel:${b.phone.replace(/\s/g, '')}`} className="text-white/60 hover:text-gold-400 text-xs flex gap-1.5 mb-1 transition-colors">
                    <Phone className="w-3 h-3 text-gold-500 mt-0.5 flex-shrink-0" />
                    {b.phone}
                  </a>
                  <p className="text-white/50 text-xs flex gap-1.5">
                    <Clock className="w-3 h-3 text-gold-500 mt-0.5 flex-shrink-0" />
                    Daily, {b.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} The Glow Lab Aesthetics and Wellness Clinic. All rights reserved.</p>
          <p>Designed with ✦ in the Philippines</p>
        </div>
      </div>
    </footer>
  )
}
