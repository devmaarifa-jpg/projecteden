import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import FadeUp from '../components/FadeUp'
import heroImage from '../assets/5d8b614840b71c5619970a8382e0292e.webp.jpg'

const TICKER_ITEMS = [
  'Landscape Architecture',
  'Master Planning',
  'Ecological Restoration',
  'Garden Design',
  'Nairobi · Kenya',
  'Indigenous Flora',
  'Site Intelligence',
  'Hardscape & Water',
  'Sustainable Systems',
  'Built to Endure',
]
const TICKER = [...TICKER_ITEMS, ...TICKER_ITEMS]

const projects = [
  {
    title: "Erick's Residence",
    category: 'Residential Garden',
    location: 'Nairobi, Kenya',
    year: '2025',
    img: '/portfolio/ericks-residence/Rev1_2 - Photo.jpg',
    tall: true,
  },
  {
    title: 'Kabarak Residence',
    category: 'Private Estate',
    location: 'Kabarak, Kenya',
    year: '2025',
    img: '/portfolio/kabarak-residence/img64.jpg',
    tall: false,
  },
  {
    title: 'Coast Residence',
    category: 'Coastal Garden',
    location: 'Mombasa, Kenya',
    year: '2024',
    img: '/portfolio/coast-residence/WhatsApp Image 2026-04-10 at 09.49.27.jpeg',
    tall: false,
  },
]

const services = [
  { num: '01', title: 'Master Planning', desc: 'Comprehensive site analysis and spatial strategy' },
  { num: '02', title: 'Garden Design', desc: 'Residential and estate outdoor environments' },
  { num: '03', title: 'Ecological Restoration', desc: 'Habitat recovery and rewilding programs' },
  { num: '04', title: 'Hardscape & Water', desc: 'Structures, paving, pools, and water features' },
  { num: '05', title: 'Planting & Horticulture', desc: 'Indigenous flora systems and plant selection' },
  { num: '06', title: 'Irrigation & Smart Systems', desc: 'Water-efficient, sensor-led design' },
]

const testimonials = [
  {
    quote: 'Project Eden transformed our garden completely. From concept to implementation the process was seamless, and they really listened.',
    author: 'Willy Mwangi',
    role: 'Homeowner, Nairobi',
  },
  {
    quote: 'Getting them to design our outdoor space was the best decision we made. They made the whole project feel exciting rather than overwhelming.',
    author: 'John Kennedy Otieno',
    role: 'Homeowner, Kenya',
  },
  {
    quote: 'Their presentations are beautiful and jargon-free. They have a real talent for taking a rough idea and turning it into something extraordinary.',
    author: 'Melissa Wandia',
    role: 'Homeowner, Kenya',
  },
]

export default function Home() {
  return (
    <main>

      {/* --- HERO ---------------------------------------------------- */}
      <section className="relative h-screen min-h-[640px] flex flex-col justify-end overflow-hidden">
        {/* Full-bleed background image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[8s] ease-out"
          style={{ backgroundImage: `url(${heroImage})`, transform: 'scale(1)' }}
        />
        {/* Gradient overlay - strong enough to keep text readable at all times */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,8,6,0.88) 0%, rgba(10,8,6,0.45) 50%, rgba(10,8,6,0.15) 100%)' }} />

        {/* Hero text content - centered */}
        <div className="relative z-10 wrap pb-12 md:pb-16 flex flex-col items-center text-center">
          <p className="anim anim-1 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase text-white/60 border border-white/20 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span>
            Landscape Architecture Studio · Nairobi
          </p>

          <h1 className="display text-white mb-6" style={{ lineHeight: 1.05 }}>
            <span className="anim anim-2 block">Where nature</span>
            <span className="anim anim-3 block" style={{ color: '#D4C5A9' }}>meets design.</span>
          </h1>

          <p className="anim anim-4 text-white/70 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-lg">
            We craft landscapes that feel both familiar and finer: spaces designed for this place, this climate, this life.
          </p>

          <div className="anim anim-5 flex flex-wrap justify-center items-center gap-4 mb-12">
            <Link to="/projects" className="btn-white">
              Explore Projects <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="btn-ghost-white">
              Begin a Commission
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 border-t border-white/15 pt-7">
            {[
              { v: '15+', l: 'Commissions' },
              { v: '100%', l: 'Native Palettes' },
              { v: '3', l: 'Regions' },
            ].map(({ v, l }) => (
              <div key={l} className="anim anim-5">
                <p className="text-3xl font-bold text-white leading-none mb-1">{v}</p>
                <p className="text-[11px] font-medium text-white/50 uppercase tracking-wider">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee strip at very bottom of hero */}
        <div className="relative z-10 border-t border-white/10 py-3 overflow-hidden bg-black/20 backdrop-blur-sm">
          <div className="ticker-wrap">
            <div className="ticker-inner">
              {TICKER.map((item, i) => (
                <span key={i} className="inline-flex items-center gap-4 px-5 text-[10px] font-semibold tracking-[0.25em] uppercase text-white/55">
                  {item}
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/30" />
                </span>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* â”€â”€â”€ PHILOSOPHY STATEMENT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="section border-b border-[var(--rule)]">
        <div className="wrap">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <FadeUp className="lg:col-span-7">
              <p className="font-serif leading-none select-none mb-2" style={{ fontSize: 'clamp(5rem, 12vw, 9rem)', color: 'var(--gold)', lineHeight: 0.7 }}>"</p>
              <p className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] leading-[1.1] text-[var(--ink)] max-w-3xl font-medium" style={{ letterSpacing: '-0.01em' }}>
                A landscape should not just be seen, it should be felt through season, texture, and memory.
              </p>
            </FadeUp>
            <FadeUp delay={150} className="lg:col-span-5 lg:border-l border-[var(--rule)] lg:pl-14 lg:pt-8">
              <p className="label-accent mb-5">Studio Ethos</p>
              <p className="text-[var(--ink-muted)] leading-relaxed text-sm mb-8">
                Our practice begins from site ecology: how land holds water, how canopy casts shade at noon, how a garden feels after a long rain. Design follows from that intelligence, not the other way around.
              </p>
              <Link to="/about" className="btn-outline">
                About the Studio <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* â”€â”€â”€ SERVICES â€” editorial list â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="section">
        <div className="wrap">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 pb-4 border-b border-[var(--rule)]">
              <div>
                <p className="label mb-3">Practice Scope</p>
                <h2 className="display-sm">What we build.</h2>
              </div>
              <Link to="/services" className="hidden sm:inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-muted)] hover:text-[var(--forest)] transition-colors">
                All Services <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>

          <div>
            {services.map(({ num, title, desc }, i) => (
              <FadeUp key={num} delay={i * 50}>
                <Link
                  to="/services"
                  className="group flex items-center gap-8 lg:gap-14 py-6 border-b border-[var(--rule)] hover:bg-[var(--surface)] -mx-5 sm:-mx-8 lg:-mx-12 px-5 sm:px-8 lg:px-12 transition-all duration-300"
                >
                  <span className="font-serif text-3xl md:text-5xl font-light shrink-0 transition-colors duration-300 group-hover:text-[var(--forest)]" style={{ color: 'var(--gold)', lineHeight: 1 }}>{num.replace('0', '')}</span>
                  <h3 className="text-xl md:text-3xl lg:text-4xl leading-none flex-1 group-hover:text-[var(--forest)] transition-colors duration-300">
                    {title}
                  </h3>
                  <span className="hidden md:block text-[15px] text-[var(--ink-muted)] flex-1 text-right group-hover:text-[var(--forest)] transition-colors duration-300">{desc}</span>
                  <ArrowRight className="w-5 h-5 text-[var(--forest)] opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0" />
                </Link>
              </FadeUp>
            ))}
          </div>

          <div className="mt-8 sm:hidden">
            <Link to="/services" className="btn-solid">
              All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PROJECTS ────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[var(--surface)]">
        <div className="wrap">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <p className="label mb-3">Selected Work</p>
                <h2 className="display-sm text-[var(--ink)]">Built, not imagined.</h2>
              </div>
              <Link to="/projects" className="hidden sm:inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--ink-mid)] hover:text-[var(--forest)] transition-colors">
                Full Portfolio <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {projects.map((p, i) => (
              <FadeUp key={p.title} delay={i * 80} className="w-full">
                <Link
                  to="/projects"
                  className="group img-hover block relative overflow-hidden rounded-2xl shadow-lg"
                  style={{ height: '400px' }}
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent rounded-2xl" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-[9px] uppercase tracking-[0.28em] text-white/50 mb-1.5">{p.category} · {p.location} · {p.year}</p>
                    <h3 className="text-xl md:text-2xl text-white leading-tight font-semibold">{p.title}</h3>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={200} className="mt-8 sm:hidden">
            <Link to="/projects" className="btn-ghost-white">
              View Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* â”€â”€â”€ TESTIMONIALS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="section border-b border-[var(--rule)]">
        <div className="wrap">
          <FadeUp>
            <div className="grid lg:grid-cols-12 gap-6 mb-14 pb-6 border-b border-[var(--rule)]">
              <div className="lg:col-span-4">
                <p className="label mb-3">Client Notes</p>
                <h2 className="display-sm">Heard from the field.</h2>
              </div>
              <div className="lg:col-span-8 flex items-end">
                <p className="text-[var(--ink-muted)] text-sm leading-relaxed max-w-lg">
                  Every garden tells a story. These are shared by the people who now live in them.
                </p>
              </div>
            </div>
          </FadeUp>

          <div>
            {testimonials.map((t, i) => (
              <FadeUp key={t.author} delay={i * 70}>
                <div className={`grid md:grid-cols-12 gap-6 py-8 border-b border-[var(--rule)] ${i === 0 ? 'border-t' : ''}`}>
                  <div className="md:col-span-9">
                    <span className="font-serif text-5xl leading-none select-none" style={{ color: 'var(--gold)', lineHeight: 0.8, display: 'block', marginBottom: '0.5rem' }}>"</span>
                    <p className="font-serif text-2xl md:text-3xl italic leading-[1.25] text-[var(--ink)]">
                      {t.quote}
                    </p>
                  </div>
                  <div className="md:col-span-3 md:text-right flex md:flex-col md:items-end justify-start gap-1 md:pt-10">
                    <p className="text-sm font-semibold text-[var(--ink)]">{t.author}</p>
                    <p className="text-xs text-[var(--ink-muted)]">{t.role}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
