import { useState, useEffect } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { InstagramIcon } from '../components/SocialIcons'
import AnimatedSection from '../components/AnimatedSection'
import { useIntersection } from '../hooks/useIntersection'

const categories = ['All', 'Facials', 'IV Drips', 'Slimming', 'Injectables', 'Sclerotherapy', 'Before & After']

const galleryItems = [
  { id: 1, src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop', alt: 'Diamond Peel facial treatment', category: 'Facials', caption: 'Diamond Peel Treatment' },
  { id: 2, src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80&fit=crop', alt: 'IV drip therapy', category: 'IV Drips', caption: 'Gluta Drip Session' },
  { id: 3, src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80&fit=crop', alt: 'Body slimming treatment', category: 'Slimming', caption: 'Ultrasound Cavitation' },
  { id: 4, src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80&fit=crop', alt: 'Glowing skin result', category: 'Before & After', caption: 'Skin Transformation' },
  { id: 5, src: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&q=80&fit=crop', alt: 'RF Microneedling treatment', category: 'Facials', caption: 'RF Microneedling' },
  { id: 6, src: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80&fit=crop', alt: 'Premium brightening IV drip', category: 'IV Drips', caption: 'Premium Brightening Drip' },
  { id: 7, src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&fit=crop', alt: 'Botox injectable treatment', category: 'Injectables', caption: 'Botox Treatment' },
  { id: 8, src: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=600&q=80&fit=crop', alt: 'Melasma removal treatment', category: 'Facials', caption: 'Melasma Removal' },
  { id: 9, src: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=600&q=80&fit=crop', alt: 'Immunity booster IV drip', category: 'IV Drips', caption: 'Immunity Booster Drip' },
  { id: 10, src: 'https://images.unsplash.com/photo-1586307612047-87cd06f24bc1?w=600&q=80&fit=crop', alt: 'RF body sculpting', category: 'Slimming', caption: 'RF Body Sculpting' },
  { id: 11, src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop&crop=top', alt: 'Before and after glow result', category: 'Before & After', caption: 'Glow Transformation' },
  { id: 12, src: 'https://images.unsplash.com/photo-1601612628452-9e99ced43524?w=600&q=80&fit=crop', alt: 'Sclerotherapy vein treatment', category: 'Sclerotherapy', caption: 'Sclerotherapy Treatment' },
]

function GalleryItem({ item, onClick }) {
  const [ref, visible] = useIntersection()
  return (
    <div
      ref={ref}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-100 dark:bg-white/5 transition-all duration-700 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      onClick={() => onClick(item)}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-5">
        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
          <p className="text-gold-300 text-xs font-semibold uppercase tracking-wider mb-1">{item.category}</p>
          <p className="text-white font-semibold text-sm">{item.caption}</p>
        </div>
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
          <ZoomIn className="w-4 h-4 text-white" />
        </div>
      </div>
    </div>
  )
}

function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in" onClick={onClose}>
      <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all">
          <X className="w-5 h-5" />
        </button>
        <img src={item.src.replace('w=600', 'w=1200')} alt={item.alt} className="w-full rounded-2xl max-h-[80vh] object-contain" />
        <div className="flex items-center justify-between mt-4">
          <div>
            <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider">{item.category}</p>
            <p className="text-white font-semibold">{item.caption}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={onPrev} className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition-all">← Prev</button>
            <button onClick={onNext} className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition-all">Next →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeFilter === 'All' ? galleryItems : galleryItems.filter(i => i.category === activeFilter)

  const currentIdx = lightbox ? filtered.findIndex(i => i.id === lightbox.id) : -1

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-24 px-4 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0f0818 0%, #0e0a14 45%, #130810 100%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
          <div className="absolute -bottom-20 left-1/4 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(224,85,99,0.09) 0%, transparent 65%)' }} />
          <div className="absolute top-10 right-1/4 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,151,58,0.08) 0%, transparent 65%)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-8 h-px bg-gold-500/60" />
            <p className="text-gold-400/80 text-[11px] font-medium tracking-[0.3em] uppercase">Results That Speak</p>
            <div className="w-8 h-px bg-gold-500/60" />
          </div>
          <h1 className="font-display font-light text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', lineHeight: 1.0, letterSpacing: '-0.01em' }}>
            Our <em className="gold-text not-italic">Gallery</em>
          </h1>
          <p className="text-white/45 max-w-md mx-auto text-sm leading-[1.9] font-light">
            Browse real treatment photos, client transformations, and a glimpse inside our luxury clinics.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="sticky top-20 z-30 bg-white/95 dark:bg-charcoal/95 backdrop-blur-md border-b border-gray-100 dark:border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeFilter === cat ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-white shadow-md' : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white/70 hover:bg-gold-50 dark:hover:bg-white/20'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-charcoal min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(item => (
              <GalleryItem key={item.id} item={item} onClick={setLightbox} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="text-gray-400 text-lg">No photos in this category yet.</p>
            </div>
          )}

          {/* Instagram link */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col items-center gap-4 p-8 rounded-3xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-100 dark:border-white/10">
              <InstagramIcon className="w-10 h-10 text-purple-500" />
              <div>
                <p className="font-bold text-charcoal dark:text-white text-lg mb-1">Follow Us on Instagram</p>
                <p className="text-gray-500 dark:text-white/60 text-sm mb-4">@theglowlabcalamba · @theglowlab.sanpablocity</p>
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href="https://www.instagram.com/theglowlabcalamba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary py-3 px-6 text-sm"
                >
                  <InstagramIcon className="w-4 h-4" />
                  Calamba Branch
                </a>
                <a
                  href="https://www.instagram.com/theglowlab.sanpablocity/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline py-3 px-6 text-sm"
                >
                  <InstagramIcon className="w-4 h-4" />
                  San Pablo Branch
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          item={lightbox}
          onClose={() => setLightbox(null)}
          onPrev={() => {
            const prev = filtered[(currentIdx - 1 + filtered.length) % filtered.length]
            setLightbox(prev)
          }}
          onNext={() => {
            const next = filtered[(currentIdx + 1) % filtered.length]
            setLightbox(next)
          }}
        />
      )}
    </>
  )
}
