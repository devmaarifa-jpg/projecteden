import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, MapPin, CalendarDays, Layers } from 'lucide-react'
import FadeUp from '../components/FadeUp'
import Gallery from '../components/Gallery'
import { projects, getProjectBySlug } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const proj = getProjectBySlug(slug)

  if (!proj) return <Navigate to="/projects" replace />

  const others = projects.filter((p) => p.slug !== proj.slug)

  return (
    <main>

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative h-[52vh] min-h-[360px] flex items-end bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url('${proj.images[0]}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--dark)] via-[var(--dark)]/45 to-transparent" />
        <div className="wrap relative z-10 pb-10 md:pb-14 flex flex-col items-center text-center">
          <Link
            to="/projects"
            className="anim anim-1 inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--forest-lt)]/80 hover:text-[var(--forest-lt)] mb-5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Projects
          </Link>
          <p className="anim anim-2 label text-[var(--forest-lt)]/70 mb-3">{proj.subtitle}</p>
          <h1 className="anim anim-3 display text-white max-w-3xl mx-auto">{proj.title}</h1>
        </div>
      </section>

      {/* ─── INFO + DESCRIPTION ──────────────────────────────────── */}
      <section className="pt-12 md:pt-16 pb-8 md:pb-10">
        <div className="wrap">
          <FadeUp>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-6 pb-6 border-b border-[var(--rule)]">
              <span className="inline-flex items-center gap-2 text-[13px] text-[var(--ink-muted)]">
                <MapPin className="w-4 h-4 text-[var(--forest)]" /> {proj.location}
              </span>
              <span className="inline-flex items-center gap-2 text-[13px] text-[var(--ink-muted)]">
                <CalendarDays className="w-4 h-4 text-[var(--forest)]" /> {proj.year}
              </span>
              <span className="inline-flex items-center gap-2 text-[13px] text-[var(--ink-muted)]">
                <Layers className="w-4 h-4 text-[var(--forest)]" /> {proj.subtitle}
              </span>
            </div>
            <p className="text-[var(--ink-muted)] leading-relaxed text-[15px] max-w-3xl mb-2">{proj.description}</p>
          </FadeUp>
        </div>
      </section>

      {/* ─── GALLERY ─────────────────────────────────────────────── */}
      <section className="pb-16 md:pb-24">
        <div className="wrap">
          <FadeUp delay={80}>
            <Gallery images={proj.images} alt={proj.title} />
          </FadeUp>
        </div>
      </section>

      {/* ─── ENQUIRE ─────────────────────────────────────────────── */}
      <section className="bg-[var(--surface)] py-16 md:py-20 border-y border-[var(--rule)]">
        <div className="wrap flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <FadeUp>
            <h2 className="font-serif text-2xl md:text-3xl">Interested in a similar project?</h2>
          </FadeUp>
          <FadeUp delay={100}>
            <Link to="/contact" className="btn-solid">
              Enquire Now <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ─── MORE PROJECTS ──────────────────────────────────────── */}
      <section className="section !py-16 md:!py-20">
        <div className="wrap">
          <p className="label mb-8">More Projects</p>
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {others.map((p, i) => (
              <FadeUp key={p.slug} delay={i * 80}>
                <Link to={`/projects/${p.slug}`} className="group block img-hover overflow-hidden relative">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-full object-cover"
                    style={{ height: '260px' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--dark)]/80 via-[var(--dark)]/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--forest-lt)]/70 mb-1.5">
                      {p.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl text-white group-hover:text-[var(--forest-lt)] transition-colors">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
