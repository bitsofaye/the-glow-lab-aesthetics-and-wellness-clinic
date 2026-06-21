import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Phone, Clock, Heart, Shield, Award, Users } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const team = [
  {
    name: 'Dr. Anna Marie Reyes',
    role: 'Medical Director & Lead Aesthetician',
    specialization: 'Board-Certified Dermatologist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&fit=crop',
    bio: 'With over 10 years in aesthetic medicine, Dr. Reyes founded The Glow Lab with a vision of making world-class skin care accessible to all.',
  },
  {
    name: 'Dr. Clara Bautista',
    role: 'Senior Aesthetic Physician',
    specialization: 'IV Therapy & Wellness Specialist',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&fit=crop',
    bio: 'Dr. Clara specializes in IV drip therapy and holistic wellness, combining medical science with a passion for patient care.',
  },
  {
    name: 'Dr. Sofia Lim',
    role: 'Aesthetic Physician',
    specialization: 'Injectables & Contouring Expert',
    image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400&q=80&fit=crop',
    bio: 'Dr. Sofia trained in South Korea and brings international expertise in advanced injectables and facial contouring to The Glow Lab.',
  },
]

const branches = [
  {
    city: 'Calamba',
    province: 'Laguna',
    address: '2/F Unit 2 Andenson Bldg 3, Brgy Parian, Calamba City, Laguna',
    phone: '+63 917 184 5931',
    hours: 'Daily: 10:00 AM – 9:00 PM',
    email: 'theglowlab.main@gmail.com',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3869.7!2d121.16!3d14.21!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDEyJzM2LjAiTiAxMjHCsDA5JzM2LjAiRQ!5e0!3m2!1sen!2sph!4v1620000000000!5m2!1sen!2sph',
    color: 'from-gold-50 to-champagne/30',
  },
  {
    city: 'San Pablo City',
    province: 'Laguna',
    address: 'Unit 3&4 Primea Bldg., Hilario Batralo St., Brgy. San Roque, San Pablo City, Laguna',
    phone: '+63 917 162 4446',
    hours: 'Daily: 10:00 AM – 9:00 PM',
    email: 'theglowlab.main@gmail.com',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3880.4!2d121.32!3d14.07!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDA0JzEyLjAiTiAxMjHCsDE5JzEyLjAiRQ!5e0!3m2!1sen!2sph!4v1620000000001!5m2!1sen!2sph',
    color: 'from-blush-50 to-rose-50',
  },
]

const values = [
  { icon: Heart, title: 'Patient-First Always', desc: 'Every decision starts with what\'s best for our clients — your safety and comfort are our top priorities.' },
  { icon: Shield, title: 'Safety & Sterility', desc: 'Clinical-grade protocols, sterile equipment, and medical-grade products for every single treatment.' },
  { icon: Award, title: 'Excellence in Results', desc: 'We don\'t settle for good enough. We pursue the best possible outcomes for every patient.' },
  { icon: Users, title: 'Accessible Luxury', desc: 'World-class aesthetics shouldn\'t be a luxury only for the few. We make it achievable for everyone.' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-24 px-4 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0f0818 0%, #0e0a14 45%, #130810 100%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
          <div className="absolute -bottom-20 right-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,151,58,0.09) 0%, transparent 65%)' }} />
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(224,85,99,0.08) 0%, transparent 65%)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-8 h-px bg-gold-500/60" />
            <p className="text-gold-400/80 text-[11px] font-medium tracking-[0.3em] uppercase">Our Story</p>
            <div className="w-8 h-px bg-gold-500/60" />
          </div>
          <h1 className="font-display font-light text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', lineHeight: 1.0, letterSpacing: '-0.01em' }}>
            About <em className="gold-text not-italic">The Glow Lab</em>
          </h1>
          <p className="text-white/45 max-w-md mx-auto text-sm leading-[1.9] font-light">
            Born from a belief that everyone deserves to feel beautiful — without compromise on quality or safety.
          </p>
        </div>
      </section>

      {/* Mission / Story */}
      <section className="py-24 px-4 bg-white dark:bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80&fit=crop"
                  alt="The Glow Lab clinic"
                  className="rounded-3xl shadow-2xl w-full object-cover aspect-square"
                />
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-[#16213e] rounded-2xl p-6 shadow-xl border border-gold-100 dark:border-gold-900/30 max-w-[200px]">
                  <p className="text-3xl font-bold gold-text mb-1">2019</p>
                  <p className="text-xs text-gray-500 dark:text-white/60 leading-tight">Established in Laguna, Philippines</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <p className="section-subtitle mb-4">Our Mission</p>
              <h2 className="section-title mb-6">
                Affordable Luxury,<br />
                <span className="gold-text">Doctor-Led Aesthetics</span>
              </h2>
              <div className="space-y-5 text-gray-600 dark:text-white/70 leading-relaxed">
                <p>
                  The Glow Lab was founded on a simple yet powerful belief: <em>everyone deserves to glow</em>. We set out to break the notion that premium aesthetic care is only accessible to those who can afford sky-high prices.
                </p>
                <p>
                  Our clinic was built from the ground up with one promise — all treatments are performed exclusively by certified doctors. We never compromise on safety, sterility, or expertise, regardless of price point.
                </p>
                <p>
                  With branches in Calamba City and San Pablo City, Laguna, The Glow Lab is committed to bringing doctor-led aesthetic treatments closer to every client — each location holding the same standard of excellence, warmth, and care.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-10">
                {[
                  { number: '5+', label: 'Years of Excellence' },
                  { number: '1000+', label: 'Happy Clients' },
                  { number: '2', label: 'Branch Locations' },
                  { number: '100%', label: 'Doctor-Led Treatments' },
                ].map(({ number, label }) => (
                  <div key={label} className="text-center p-5 rounded-xl bg-gradient-to-br from-gold-50 to-champagne/30 dark:from-white/5 dark:to-transparent border border-gold-100 dark:border-white/10">
                    <p className="text-2xl font-bold gold-text mb-1">{number}</p>
                    <p className="text-xs text-gray-500 dark:text-white/50 font-medium">{label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 bg-gradient-to-br from-gold-50 to-champagne/30 dark:from-[#16213e] dark:to-charcoal">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subtitle mb-3">What We Stand For</p>
            <h2 className="section-title">Our Core Values</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <AnimatedSection key={title}>
                <div className="luxury-card p-7 text-center hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-100 to-gold-200 dark:from-gold-900/40 dark:to-gold-800/20 flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-7 h-7 text-gold-600 dark:text-gold-400" />
                  </div>
                  <h3 className="font-bold text-charcoal dark:text-white mb-3 text-base">{title}</h3>
                  <p className="text-gray-500 dark:text-white/60 text-sm leading-relaxed">{desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 bg-white dark:bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subtitle mb-3">The Experts Behind Your Glow</p>
            <h2 className="section-title mb-4">Meet Our Doctors</h2>
            <p className="text-gray-500 dark:text-white/60 max-w-xl mx-auto">
              Our team of certified medical professionals brings years of expertise and an artistic touch to every treatment.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <AnimatedSection key={member.name}>
                <div className="luxury-card group overflow-hidden hover:-translate-y-2">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-gold-300 text-xs font-semibold uppercase tracking-wider">{member.specialization}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-charcoal dark:text-white text-lg mb-1">{member.name}</h3>
                    <p className="text-gold-600 dark:text-gold-400 text-sm font-medium mb-3">{member.role}</p>
                    <p className="text-gray-500 dark:text-white/60 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Branch Locations */}
      <section className="py-24 px-4 bg-gray-50 dark:bg-[#16213e]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-subtitle mb-3">Find Us</p>
            <h2 className="section-title mb-4">Our Branch Locations</h2>
            <p className="text-gray-500 dark:text-white/60 max-w-lg mx-auto">
              Two branches, one uncompromising standard. Find the nearest Glow Lab to you.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {branches.map((b) => (
              <AnimatedSection key={b.city}>
                <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-white/10 flex flex-col">
                  {/* Map */}
                  <div className="aspect-video">
                    <iframe
                      src={b.mapSrc}
                      className="w-full h-full"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map of ${b.city} branch`}
                    />
                  </div>

                  {/* Info */}
                  <div className={`p-8 bg-gradient-to-br ${b.color} dark:from-white/5 dark:to-transparent flex flex-col flex-1`}>
                    <p className="section-subtitle mb-2">{b.province}</p>
                    <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-5">{b.city} Branch</h3>
                    <div className="space-y-3 flex-1">
                      <div className="flex gap-3 text-sm text-gray-600 dark:text-white/70">
                        <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                        <span>{b.address}</span>
                      </div>
                      <div className="flex gap-3 text-sm">
                        <Phone className="w-5 h-5 text-gold-500 flex-shrink-0" />
                        <a href={`tel:${b.phone.replace(/\s/g, '')}`} className="text-gold-600 dark:text-gold-400 hover:underline font-medium">{b.phone}</a>
                      </div>
                      <div className="flex gap-3 text-sm text-gray-600 dark:text-white/70">
                        <Clock className="w-5 h-5 text-gold-500 flex-shrink-0" />
                        <span>{b.hours}</span>
                      </div>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link to="/booking" className="btn-primary py-3 px-6 text-sm">
                        Book Here <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline py-3 px-6 text-sm"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-white dark:bg-charcoal text-center">
        <AnimatedSection className="max-w-xl mx-auto">
          <p className="section-subtitle mb-4">Join the Glow Family</p>
          <h2 className="section-title mb-6">Experience the Difference</h2>
          <p className="text-gray-500 dark:text-white/60 mb-10 leading-relaxed">
            Come in for a consultation and discover why thousands of clients trust The Glow Lab for their aesthetic needs.
          </p>
          <Link to="/booking" className="btn-primary">
            Book a Consultation <ArrowRight className="w-5 h-5" />
          </Link>
        </AnimatedSection>
      </section>
    </>
  )
}
