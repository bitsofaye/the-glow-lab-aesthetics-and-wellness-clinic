import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, MessageCircle, Phone, Clock, ArrowRight, Calendar, User, MapPin, Sparkles } from 'lucide-react'
import { serviceCategories } from '../data/services'

const branches = [
  { value: 'calamba', label: 'Calamba, Laguna', hours: '10:00 AM – 9:00 PM' },
  { value: 'san-pablo', label: 'San Pablo City, Laguna', hours: '10:00 AM – 9:00 PM' },
]

const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM',
]

const allServices = serviceCategories.flatMap(cat =>
  cat.services.map(s => ({ ...s, category: cat.name }))
)

export default function Booking() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    branch: '',
    service: '',
    date: '',
    time: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required.'
    if (!form.phone.trim()) e.phone = 'Phone number is required.'
    if (!form.branch) e.branch = 'Please select a branch.'
    if (!form.service) e.service = 'Please select a service.'
    if (!form.date) e.date = 'Please choose a date.'
    if (!form.time) e.time = 'Please choose a time slot.'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1800)
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const inputClass = (field) =>
    `w-full px-4 py-3.5 rounded-xl border text-charcoal dark:text-white placeholder-gray-400 bg-white dark:bg-white/5 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-200 ${
      errors[field]
        ? 'border-red-400 dark:border-red-500'
        : 'border-gray-200 dark:border-white/20 hover:border-gold-300 dark:hover:border-gold-600'
    }`

  const today = new Date().toISOString().split('T')[0]

  if (submitted) {
    return (
      <div className="min-h-screen pt-28 pb-20 px-4 flex items-center justify-center bg-gradient-to-br from-gold-50 to-champagne/30 dark:from-charcoal dark:to-[#16213e]">
        <div className="max-w-lg w-full text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-8 shadow-xl">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-charcoal dark:text-white mb-4">Booking Request Sent!</h1>
          <p className="text-gray-500 dark:text-white/60 leading-relaxed mb-3">
            Thank you, <strong className="text-charcoal dark:text-white">{form.name}</strong>! Your appointment request for <strong className="text-gold-600 dark:text-gold-400">{form.service}</strong> at our <strong className="text-charcoal dark:text-white">{branches.find(b => b.value === form.branch)?.label}</strong> branch has been received.
          </p>
          <p className="text-gray-500 dark:text-white/60 mb-10">
            Our team will confirm your slot on <strong className="text-charcoal dark:text-white">{form.date}</strong> at <strong className="text-charcoal dark:text-white">{form.time}</strong>. We'll reach you on <strong className="text-charcoal dark:text-white">{form.phone}</strong>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a
              href="https://m.me/theglowlab"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="w-5 h-5" />
              Message on Messenger
            </a>
            <a
              href="https://wa.me/639171845931"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Phone className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
          <Link to="/" className="text-gold-600 dark:text-gold-400 text-sm font-medium hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-24 px-4 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0f0818 0%, #0e0a14 45%, #130810 100%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
          <div className="absolute top-10 right-1/4 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,151,58,0.09) 0%, transparent 65%)' }} />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(224,85,99,0.07) 0%, transparent 65%)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-8 h-px bg-gold-500/60" />
            <p className="text-gold-400/80 text-[11px] font-medium tracking-[0.3em] uppercase">Reserve Your Spot</p>
            <div className="w-8 h-px bg-gold-500/60" />
          </div>
          <h1 className="font-display font-light text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', lineHeight: 1.0, letterSpacing: '-0.01em' }}>
            Book Your <em className="gold-text not-italic">Appointment</em>
          </h1>
          <p className="text-white/45 max-w-md mx-auto text-sm leading-[1.9] font-light">
            Choose your preferred branch, service, and time. Our team will confirm within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50 dark:bg-charcoal">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Sidebar info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick contact */}
              <div className="luxury-card p-7">
                <h3 className="font-bold text-charcoal dark:text-white text-lg mb-5">Quick Inquiry</h3>
                <p className="text-gray-500 dark:text-white/60 text-sm mb-5">Prefer to chat? Reach us directly via:</p>
                <div className="space-y-3">
                  <a
                    href="https://m.me/theglowlab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-charcoal dark:text-white text-sm group-hover:text-blue-600 transition-colors">Facebook Messenger</p>
                      <p className="text-gray-500 dark:text-white/50 text-xs">Message us anytime</p>
                    </div>
                  </a>
                  <a
                    href="https://wa.me/639171845931"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/40 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-charcoal dark:text-white text-sm group-hover:text-green-600 transition-colors">WhatsApp</p>
                      <p className="text-gray-500 dark:text-white/50 text-xs">+63 917 184 5931</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Branch hours */}
              <div className="luxury-card p-7">
                <h3 className="font-bold text-charcoal dark:text-white text-lg mb-5 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gold-500" />
                  Branch Hours
                </h3>
                <div className="space-y-4">
                  {branches.map(b => (
                    <div key={b.value} className="border-b border-gray-100 dark:border-white/10 pb-3 last:border-0 last:pb-0">
                      <p className="font-semibold text-charcoal dark:text-white text-sm">{b.label}</p>
                      <p className="text-gold-600 dark:text-gold-400 text-xs mt-0.5">Daily: {b.hours}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="luxury-card p-7 bg-gradient-to-br from-gold-50 to-champagne/40 dark:from-white/5 dark:to-transparent">
                <h3 className="font-bold text-charcoal dark:text-white text-sm mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold-500" />
                  Booking Tips
                </h3>
                <ul className="space-y-2 text-xs text-gray-500 dark:text-white/60">
                  <li className="flex gap-2"><span className="text-gold-500">✦</span> Book 2-3 days in advance for popular slots</li>
                  <li className="flex gap-2"><span className="text-gold-500">✦</span> Arrive 10 minutes early for consultation</li>
                  <li className="flex gap-2"><span className="text-gold-500">✦</span> Remove makeup before facial appointments</li>
                  <li className="flex gap-2"><span className="text-gold-500">✦</span> Stay hydrated before IV drip sessions</li>
                </ul>
              </div>
            </div>

            {/* Booking form */}
            <div className="lg:col-span-2">
              <div className="luxury-card p-8">
                <h2 className="text-2xl font-bold text-charcoal dark:text-white mb-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-100 dark:bg-gold-900/40 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-gold-600 dark:text-gold-400" />
                  </div>
                  Appointment Details
                </h2>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Personal info */}
                  <div>
                    <h3 className="text-sm font-semibold text-charcoal dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                      <User className="w-4 h-4 text-gold-500" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Full Name *</label>
                        <input type="text" placeholder="e.g. Maria Santos" value={form.name} onChange={set('name')} className={inputClass('name')} />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Phone Number *</label>
                        <input type="tel" placeholder="+63 917 000 0000" value={form.phone} onChange={set('phone')} className={inputClass('phone')} />
                        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Email Address</label>
                        <input type="email" placeholder="youremail@example.com" value={form.email} onChange={set('email')} className={inputClass('email')} />
                      </div>
                    </div>
                  </div>

                  {/* Appointment details */}
                  <div>
                    <h3 className="text-sm font-semibold text-charcoal dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gold-500" />
                      Appointment Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Branch *</label>
                        <select value={form.branch} onChange={set('branch')} className={inputClass('branch')}>
                          <option value="">Select branch...</option>
                          {branches.map(b => (
                            <option key={b.value} value={b.value}>{b.label}</option>
                          ))}
                        </select>
                        {errors.branch && <p className="text-red-400 text-xs mt-1">{errors.branch}</p>}
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Service *</label>
                        <select value={form.service} onChange={set('service')} className={inputClass('service')}>
                          <option value="">Select service...</option>
                          {serviceCategories.map(cat => (
                            <optgroup key={cat.id} label={`${cat.icon} ${cat.name}`}>
                              {cat.services.map(svc => (
                                <option key={svc.name} value={svc.name}>{svc.name} — {svc.price}</option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Preferred Date *</label>
                        <input type="date" min={today} value={form.date} onChange={set('date')} className={inputClass('date')} />
                        {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Preferred Time *</label>
                        <select value={form.time} onChange={set('time')} className={inputClass('time')}>
                          <option value="">Select time...</option>
                          {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                        {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-white/60 uppercase tracking-wide mb-2 block">Special Notes or Concerns</label>
                    <textarea
                      rows={3}
                      placeholder="Any allergies, concerns, or special requests? Let us know..."
                      value={form.notes}
                      onChange={set('notes')}
                      className={`${inputClass('')} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending Request...
                      </>
                    ) : (
                      <>
                        Confirm Appointment
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-gray-400 dark:text-white/40">
                    By submitting, you agree to be contacted for appointment confirmation.
                    <br />No spam — we only reach out about your booking.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
