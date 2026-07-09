import { useEffect, useRef, useState } from 'react'

interface FadeUpProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export default function FadeUp({ children, delay = 0, className = '' }: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.matchMedia('(max-width: 768px)').matches)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // On mobile, trigger immediately when even slightly in view
    const mobile = window.matchMedia('(max-width: 768px)').matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      {
        threshold: mobile ? 0.01 : 0.08,
        rootMargin: mobile ? '0px 0px 140px 0px' : '0px 0px 60px 0px',
      }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Shorter, snappier motion on small screens keeps scrolling feeling light and responsive
  const mobileDelay = Math.min(delay, 180)

  return (
    <div
      ref={ref}
      className={`transition-all ${isMobile ? 'duration-[500ms]' : 'duration-[900ms]'} ${
        visible ? 'opacity-100 translate-y-0' : `opacity-0 ${isMobile ? 'translate-y-3' : 'translate-y-6'}`
      } ${className}`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        ...(delay ? { transitionDelay: `${isMobile ? mobileDelay : delay}ms` } : {}),
      }}
    >
      {children}
    </div>
  )
}
