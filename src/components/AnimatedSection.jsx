import { useIntersection } from '../hooks/useIntersection'

export default function AnimatedSection({ children, className = '', delay = 0 }) {
  const [ref, visible] = useIntersection()

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  )
}
