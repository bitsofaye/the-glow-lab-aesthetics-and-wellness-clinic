import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin, Phone, Mail, Clock,
  CreditCard, Banknote, Smartphone, Send, ArrowRight
} from 'lucide-react'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '../components/SocialIcons'
import AnimatedSection from '../components/AnimatedSection'

const branches = [
  {
    city: 'Calamba',
    province: 'Laguna',
    address: '2/F Unit 2 Andenson Bldg 3, Brgy Parian, Calamba City, Laguna',
    phone: '+63 917 184 5931',
    email: 'theglowlab.main@gmail.com',
    hours: { label: 'Daily', time: '10:00 AM – 9:00 PM' },
    color: 'border-gold-200 dark:border-gold-900/40',
    accent: 'bg-gold-50 dark:bg-gold-900/20',
  },
  {
    city: 'San Pablo City',
    province: 'Laguna',
    address: 'Unit 3&4 Primea Bldg., Hilario Batralo St., Brgy. San Roque, San Pablo City, Laguna',
    phone: '+63 917 162 4446',
    email: 'theglowlab.main@gmail.com',
    hours: { label: 'Daily', time: '10:00 AM – 9:00 PM' },
    color: 'border-blush-200 dark:border-blush-900/40',
    accent: 'bg-blush-50 dark:bg-blush-900/20',
  },
]

const paymentMethods = [
  { icon: Banknote, label: 'Cash', desc: 'Accepted at all branches' },
  { icon: CreditCard, label: 'Credit / Debit Card', desc: 'Visa, Mastercard, etc.' },
  { icon: Smartphone, label: 'GCash', desc: 'Instant mobile payment' },
  { icon: Send, label: 'Online Transfer', desc: 'Bank transfer available' },
]

const socials = [
  { icon: FacebookIcon, label: 'Facebook', handle: 'The Glow Lab — Calamba', href: 'https://www.facebook.com/p/The-Glow-Lab-Aesthetic-and-Wellness-Clinic-Calamba-Laguna-100063787405122/', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500 hover:text-white' },
  { icon: FacebookIcon, label: 'Facebook', handle: 'The Glow Lab — San Pablo', href: 'https://www.facebook.com/bbmelaidecastro/', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500 hover:text-white' },
  { icon: InstagramIcon, label: 'Instagram', handle: '@theglowlabcalamba', href: 'https://www.instagram.com/theglowlabcalamba/', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 hover:bg-pink-500 hover:text-white' },
  { icon: YoutubeIcon, label: 'YouTube', handle: 'The Glow Lab PH', href: 'https://youtube.com', color: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-24 px-4 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0f0818 0%, #0e0a14 45%, #130810 100%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
          <div className="absolute top-10 right-1/3 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,151,58,0.08) 0%, transparent 65%)' }} />
          <div className="absolute -bottom-20 left-1/4 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(224,85,99,0.09) 0%, transparent 65%)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-8 h-px bg-gold-500/60" />
            <p className="text-gold-400/80 text-[11px] font-medium tracking-[0.3em] uppercase">We'd Love to Hear From You</p>
            <div className="w-8 h-px bg-gold-500/60" />
          </div>
          <h1 className="font-display font-light text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', lineHeight: 1.0, letterSpacing: '-0.01em' }}>
            Get in <em className="gold-text not-italic">Touch</em>
          </h1>
          <p className="text-white/45 max-w-md mx-auto text-sm leading-[1.9] font-light">
            Questions, booking inquiries, or just curious about a treatment? We're here for you — always.
          </p>
        </div>
      </section>

      {/* Branch Cards */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subtitle mb-3">Find Our Branches</p>
            <h2 className="section-title">Branch Directory</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {branches.map(b => (
              <AnimatedSection key={b.city}>
                <div className={`luxury-card border-2 ${b.color} h-full`}>
                  <div className={`px-7 py-5 ${b.accent} border-b border-gray-100 dark:border-white/10`}>
                    <p className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-widest">{b.province}</p>
                    <h3 className="text-xl font-bold text-charcoal dark:text-white mt-1">{b.city}</h3>
                  </div>
                  <div className="p-7 space-y-4">
                    <div className="flex gap-3">
                      <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-600 dark:text-white/70 text-sm leading-relaxed">{b.address}</p>
                    </div>
                    <div className="flex gap-3 items-center">
                      <Phone className="w-5 h-5 text-gold-500 flex-shrink-0" />
                      <a href={`tel:${b.phone.replace(/\s/g, '')}`} className="text-gold-600 dark:text-gold-400 text-sm font-semibold hover:underline">
                        {b.phone}
                      </a>
                    </div>
                    <div className="flex gap-3 items-center">
                      <Mail className="w-5 h-5 text-gold-500 flex-shrink-0" />
                      <a href={`mailto:${b.email}`} className="text-gray-600 dark:text-white/70 text-sm hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
                        {b.email}
                      </a>
                    </div>
                    <div className="flex gap-3 items-start">
                      <Clock className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-gray-600 dark:text-white/70 text-sm">{b.hours.label}</p>
                        <p className="text-charcoal dark:text-white text-sm font-semibold">{b.hours.time}</p>
                      </div>
                    </div>
                    <div className="pt-3 flex gap-3">
                      <Link to="/booking" className="btn-primary py-2.5 px-5 text-sm flex-1 justify-center">
                        Book Now
                      </Link>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline py-2.5 px-4 text-sm"
                      >
                        Map
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods & Hours */}
      <section className="py-24 px-4 bg-white dark:bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Payment */}
            <AnimatedSection>
              <p className="section-subtitle mb-4">How to Pay</p>
              <h2 className="text-2xl font-bold text-charcoal dark:text-white mb-8">Payment Options</h2>
              <div className="grid grid-cols-2 gap-4">
                {paymentMethods.map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="luxury-card p-5 hover:-translate-y-1 group">
                    <div className="w-12 h-12 rounded-xl bg-gold-100 dark:bg-gold-900/40 flex items-center justify-center mb-4 group-hover:bg-gold-500 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-gold-600 dark:text-gold-400 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <p className="font-semibold text-charcoal dark:text-white text-sm mb-1">{label}</p>
                    <p className="text-gray-500 dark:text-white/50 text-xs">{desc}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Hours breakdown */}
            <AnimatedSection>
              <p className="section-subtitle mb-4">When We're Open</p>
              <h2 className="text-2xl font-bold text-charcoal dark:text-white mb-8">Operating Hours</h2>
              <div className="space-y-4">
                <div className="luxury-card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-charcoal dark:text-white">Calamba Branch</p>
                      <p className="text-gray-500 dark:text-white/60 text-sm mt-0.5">Monday – Sunday (including holidays)</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold-600 dark:text-gold-400 font-bold">10:00 AM</p>
                      <p className="text-gray-400 text-xs">to</p>
                      <p className="text-gold-600 dark:text-gold-400 font-bold">9:00 PM</p>
                    </div>
                  </div>
                </div>
                <div className="luxury-card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-charcoal dark:text-white">San Pablo City Branch</p>
                      <p className="text-gray-500 dark:text-white/60 text-sm mt-0.5">Monday – Sunday (including holidays)</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold-600 dark:text-gold-400 font-bold">10:00 AM</p>
                      <p className="text-gray-400 text-xs">to</p>
                      <p className="text-gold-600 dark:text-gold-400 font-bold">9:00 PM</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-gold-50 dark:bg-gold-900/20 border border-gold-200 dark:border-gold-900/40">
                  <p className="text-sm text-charcoal dark:text-white font-semibold mb-1">💡 Walk-ins Welcome</p>
                  <p className="text-xs text-gray-500 dark:text-white/60">However, booking in advance guarantees your preferred time slot. Slots fill fast, especially on weekends!</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-24 px-4 bg-gradient-to-br from-gold-50 to-champagne/30 dark:from-[#16213e] dark:to-charcoal">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="section-subtitle mb-3">Stay Connected</p>
            <h2 className="section-title mb-4">Follow Us on Social Media</h2>
            <p className="text-gray-500 dark:text-white/60 max-w-lg mx-auto">
              Stay updated with promos, client transformations, and new treatments by following our social media pages.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {socials.map(({ icon: Icon, label, handle, href, color }) => (
              <AnimatedSection key={handle}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`luxury-card p-6 flex flex-col items-center text-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${color}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-bold text-charcoal dark:text-white text-sm">{label}</p>
                    <p className="text-gray-500 dark:text-white/60 text-xs mt-0.5">{handle}</p>
                  </div>
                  <span className="text-xs font-semibold text-gold-600 dark:text-gold-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Follow <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-24 px-4 bg-white dark:bg-charcoal">
        <div className="max-w-2xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <p className="section-subtitle mb-3">Send a Message</p>
            <h2 className="section-title mb-4">Have a Question?</h2>
            <p className="text-gray-500 dark:text-white/60">Fill out the form and we'll get back to you within 24 hours.</p>
          </AnimatedSection>

          {sent ? (
            <AnimatedSection>
              <div className="luxury-card p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-5">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Message Sent!</h3>
                <p className="text-gray-500 dark:text-white/60 mb-6">Thank you for reaching out. We'll reply to {form.email || 'your message'} within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }} className="btn-outline py-2.5 px-6 text-sm">
                  Send Another
                </button>
              </div>
            </AnimatedSection>
          ) : (
            <AnimatedSection>
              <div className="luxury-card p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-white/20 bg-white dark:bg-white/5 text-charcoal dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Email *</label>
                      <input
                        required
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-white/20 bg-white dark:bg-white/5 text-charcoal dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Message *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="What can we help you with?"
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-white/20 bg-white dark:bg-white/5 text-charcoal dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center py-4">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  )
}
