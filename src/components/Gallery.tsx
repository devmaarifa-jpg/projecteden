import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Images } from 'lucide-react'

interface GalleryProps {
  images: string[]
  alt: string
}

export default function Gallery({ images, alt }: GalleryProps) {
  const [index, setIndex] = useState(0)

  const prev = useCallback(() => {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1))
  }, [images.length])

  const next = useCallback(() => {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1))
  }, [images.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  if (images.length === 0) return null

  return (
    <div>
      {/* Main viewer */}
      <div className="relative overflow-hidden bg-[var(--surface)]" style={{ borderRadius: '1.5rem' }}>
        <img
          src={images[index]}
          alt={`${alt} - view ${index + 1}`}
          className="w-full object-cover"
          style={{ height: 'min(64vh, 620px)' }}
        />

        {/* Prev / Next flat icon controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center bg-[var(--dark)]/50 backdrop-blur-sm text-[var(--forest-lt)] hover:bg-[var(--forest)] hover:text-[var(--on-forest)] transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center bg-[var(--dark)]/50 backdrop-blur-sm text-[var(--forest-lt)] hover:bg-[var(--forest)] hover:text-[var(--on-forest)] transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Counter */}
        <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--dark)]/55 backdrop-blur-sm">
          <Images className="w-3.5 h-3.5 text-[var(--forest-lt)]" />
          <span className="text-[11px] font-medium text-[var(--forest-lt)] tracking-wide">
            {index + 1} / {images.length}
          </span>
        </div>
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2 md:gap-3 mt-3 md:mt-4 overflow-x-auto no-scrollbar pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              className={`shrink-0 overflow-hidden transition-all duration-300 ${
                i === index ? 'opacity-100 ring-2 ring-[var(--forest)]' : 'opacity-50 hover:opacity-80 ring-1 ring-[var(--rule)]'
              }`}
              style={{ width: '84px', height: '64px', borderRadius: '0.6rem' }}
              aria-label={`View photo ${i + 1}`}
            >
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
