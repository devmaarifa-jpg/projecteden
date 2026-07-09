import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, CalendarDays, Images } from 'lucide-react'
import FadeUp from '../components/FadeUp'
import { projects } from '../data/projects'

function ProjectMosaic({ images, title }: { images: string[]; title: string }) {
  const preview = images.slice(0, 5)
  const remaining = images.length - preview.length

  // Fewer than 5 photos: simple even grid, no "big tile" hero cell.
  if (preview.length <= 4) {
    return (
      <div className="grid grid-cols-2 gap-2 md:gap-2.5" style={{ height: '360px' }}>
        {preview.map((src, i) => (
          <div key={src} className="overflow-hidden" style={{ borderRadius: '0.9rem' }}>
            <img src={src} alt={`${title} view ${i + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    )
  }

  // 5+ photos: one large tile plus 4 supporting tiles, last one flagged with a "+N" overlay.
  const supporting = preview.slice(1)
  return (
    <div className="grid grid-cols-4 grid-rows-2 gap-2 md:gap-2.5" style={{ height: '360px' }}>
      <div className="col-span-2 row-span-2 overflow-hidden" style={{ borderRadius: '0.9rem' }}>
        <img src={preview[0]} alt={`${title} view 1`} className="w-full h-full object-cover" />
      </div>
      {supporting.map((src, i) => {
        const isLast = i === supporting.length - 1
        return (
          <div key={src} className="relative overflow-hidden" style={{ borderRadius: '0.9rem' }}>
            <img src={src} alt={`${title} view ${i + 2}`} className="w-full h-full object-cover" />
            {isLast && remaining > 0 && (
              <div className="absolute inset-0 bg-[var(--dark)]/65 flex flex-col items-center justify-center gap-1 backdrop-blur-[1px]">
                <Images className="w-4 h-4 text-[var(--forest-lt)]" />
                <span className="text-[13px] font-semibold text-[var(--forest-lt)]">+{remaining}</span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function Projects() {
  return (
    <main>

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative h-[60vh] min-h-[400px] flex items-end bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: "url('/portfolio/kabarak-residence/img64.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--dark)] via-[var(--dark)]/40 to-transparent" />
        <div className="wrap relative z-10 pb-12 md:pb-16 flex flex-col items-center text-center">
          <p className="anim anim-1 label text-[var(--forest-lt)]/70 mb-4">Portfolio</p>
          <h1 className="display text-white max-w-3xl mx-auto">
            <span className="anim anim-2 block">Built work shaped</span>
            <span className="anim anim-3 block" style={{ color: 'var(--gold-fixed)' }}>by site</span>
            <span className="anim anim-4 block">intelligence.</span>
          </h1>
        </div>
      </section>

      {/* ─── INTRO ────────────────────────────────────────────────── */}
      <div className="bg-[var(--surface)] border-b border-[var(--rule)] py-7">
        <div className="wrap">
          <p className="text-[var(--ink-muted)] text-[14px] leading-relaxed max-w-2xl">
            Selected commissions across private gardens and estate-scale landscapes. Open a project to browse its full photo gallery.
          </p>
        </div>
      </div>

      {/* ─── PROJECT CARDS ───────────────────────────────────────── */}
      <section className="section !py-16 md:!py-24">
        <div className="wrap">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            {projects.map((proj, i) => (
              <FadeUp key={proj.slug} delay={i * 80}>
                <Link to={`/projects/${proj.slug}`} className="group block card p-3 md:p-4 h-full">
                  <div className="img-hover">
                    <ProjectMosaic images={proj.images} title={proj.title} />
                  </div>

                  <div className="pt-5 pb-1 px-1">
                    <p className="label-accent mb-2">{proj.subtitle}</p>
                    <h2 className="font-serif text-2xl md:text-[28px] leading-tight mb-3 group-hover:text-[var(--forest)] transition-colors">
                      {proj.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)]">
                        <MapPin className="w-3.5 h-3.5" /> {proj.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)]">
                        <CalendarDays className="w-3.5 h-3.5" /> {proj.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)]">
                        <Images className="w-3.5 h-3.5" /> {proj.images.length} photos
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--forest)]">
                      View Project <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA ---------------------------------------------------- */}
      <section className="bg-[var(--surface)] py-20 md:py-28 border-t border-[var(--rule)]">
        <div className="wrap flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <FadeUp>
            <p className="label mb-4">Start a Commission</p>
            <h2 className="display-sm text-[var(--ink)]">Have a site in mind?</h2>
          </FadeUp>
          <FadeUp delay={120}>
            <Link to="/contact" className="btn-solid">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
        </div>
      </section>
    </main>
  )
}
