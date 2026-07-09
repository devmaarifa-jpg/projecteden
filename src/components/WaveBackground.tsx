import { useEffect, useRef } from 'react'

/**
 * Fixed, full-viewport backdrop of subtle translucent green wave shapes.
 * Layers drift gently on their own (CSS) and shift vertically at
 * different rates as the page scrolls (JS parallax), creating a soft
 * illusion of movement behind the content without ever competing with it.
 */
export default function WaveBackground() {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const speeds = [0.05, 0.09, 0.14]
    let ticking = false

    const apply = () => {
      const y = window.scrollY
      layerRefs.current.forEach((el, i) => {
        if (!el) return
        el.style.transform = `translate3d(0, ${y * speeds[i]}px, 0)`
      })
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(apply)
        ticking = true
      }
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        ref={(el) => { layerRefs.current[0] = el }}
        className="absolute -top-[10%] left-1/2 w-[180%] -translate-x-1/2"
      >
        <div className="wave-drift" style={{ animationDuration: '22s' }}>
          <svg viewBox="0 0 1440 500" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0,260 C240,340 480,180 720,240 C960,300 1200,380 1440,260 L1440,0 L0,0 Z"
              fill="var(--primary)"
              opacity="0.14"
            />
          </svg>
        </div>
      </div>

      <div
        ref={(el) => { layerRefs.current[1] = el }}
        className="absolute top-[38%] left-1/2 w-[190%] -translate-x-1/2"
      >
        <div className="wave-drift" style={{ animationDuration: '28s', animationDirection: 'reverse' }}>
          <svg viewBox="0 0 1440 500" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0,220 C300,140 600,300 900,220 C1140,160 1320,260 1440,220 L1440,500 L0,500 Z"
              fill="var(--primary)"
              opacity="0.10"
            />
          </svg>
        </div>
      </div>

      <div
        ref={(el) => { layerRefs.current[2] = el }}
        className="absolute top-[74%] left-1/2 w-[170%] -translate-x-1/2"
      >
        <div className="wave-drift" style={{ animationDuration: '34s' }}>
          <svg viewBox="0 0 1440 500" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0,280 C260,220 520,340 780,280 C1040,220 1300,340 1440,280 L1440,500 L0,500 Z"
              fill="var(--cream)"
              opacity="0.06"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
