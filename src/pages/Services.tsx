import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import FadeUp from '../components/FadeUp'

const services = [
  {
    num: '01',
    title: 'Master Planning',
    desc: 'Topography, hydrology, and ecology read before any design move is made.',
    deliverables: ['Site analysis synthesis', 'Landscape master plans', 'EIA coordination', 'Phasing strategy'],
  },
  {
    num: '02',
    title: 'Residential Garden Design',
    desc: 'Outdoor spaces with identity, atmosphere, and long-term resilience.',
    deliverables: ['Concept design packages', 'Planting & materials schedules', '3D spatial studies', 'Tender documentation'],
  },
  {
    num: '03',
    title: 'Ecological Restoration',
    desc: 'Habitat-first frameworks for degraded land with measurable outcomes.',
    deliverables: ['Habitat mapping', 'Invasive species strategy', 'Native restoration schemes', 'Maintenance plans'],
  },
  {
    num: '04',
    title: 'Hardscape & Water',
    desc: 'Pathways, terraces, pools, and water features that structure outdoor life.',
    deliverables: ['Hardscape detailing', 'Water feature specs', 'Material palettes', 'Construction drawings'],
  },
  {
    num: '05',
    title: 'Planting & Horticulture',
    desc: 'Layered planting systems tuned to local ecology and biodiversity goals.',
    deliverables: ['Layered planting plans', 'Species schedules', 'Procurement support', 'Aftercare guidance'],
  },
  {
    num: '06',
    title: 'Irrigation & Smart Systems',
    desc: 'Water-efficient distribution driven by responsive controls and climate logic.',
    deliverables: ['Water budget planning', 'Drip & sub-surface layouts', 'Smart control integration', 'As-built records'],
  },
  {
    num: '07',
    title: 'Sustainability Consulting',
    desc: 'Ecological performance integrated into decision-making from concept to delivery.',
    deliverables: ['Biodiversity net gain advice', 'Green roof/wall strategy', 'Carbon & ecological guidance', 'Sustainability reporting'],
  },
]

export default function Services() {
  return (
    <main>

      {/* ─── HERO ───────────────────────────────────────────────── */}
      <section
        className="relative h-[70vh] min-h-[440px] flex items-end bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: "url('/portfolio/ericks-residence/Rev1_2 - Photo.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent" />
        <div className="wrap relative z-10 pb-16 md:pb-20 flex flex-col items-center text-center">
          <p className="anim anim-1 label text-white/50 mb-5">What We Do</p>
          <h1 className="display text-white max-w-4xl mx-auto">
            <span className="anim anim-2 block">Seven ways</span>
            <span className="anim anim-3 block" style={{ color: 'var(--gold-fixed)' }}>we work</span>
            <span className="anim anim-4 block">with landscapes.</span>
          </h1>
        </div>
      </section>

      {/* ─── PROCESS STRIP ──────────────────────────────────────── */}
      <div className="bg-[var(--surface)] border-b border-[var(--rule)] py-14 md:py-16">
        <div className="wrap grid sm:grid-cols-3 gap-4 md:gap-5">
          {[
            { step: '01', title: 'Site Strategy', desc: 'Reading the land before touching it' },
            { step: '02', title: 'Design Development', desc: 'From concept to detailed intent' },
            { step: '03', title: 'Implementation', desc: 'Guided delivery and aftercare' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="card card-hover px-8 py-7">
              <p className="label text-[var(--gold)] mb-3">{step}</p>
              <p className="font-sans text-[16px] font-semibold text-[var(--ink)] tracking-wide mb-1">{title}</p>
              <p className="text-[14px] text-[var(--ink-muted)]">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── SERVICES GRID ──────────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <FadeUp>
            <div className="flex items-end justify-between mb-12 pb-5 border-b border-[var(--rule)]">
              <div>
                <p className="label mb-3">Full Scope</p>
                <h2 className="font-serif text-3xl md:text-4xl">All services</h2>
              </div>
              <Link to="/contact" className="hidden sm:flex btn-solid">
                Get a Quote <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <FadeUp key={s.num} delay={i * 35}>
                <div className="card card-hover p-7 h-full flex flex-col hover:bg-[var(--surface)] transition-colors duration-300 group">
                  <div className="flex items-start justify-between mb-6">
                    <span className="label text-[var(--gold)]">{s.num}</span>
                    <div className="w-6 h-px bg-[var(--rule)] mt-2" />
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl mb-3 group-hover:text-[var(--forest)] transition-colors duration-200">{s.title}</h3>
                  <p className="text-[13px] text-[var(--ink-muted)] leading-relaxed mb-6 flex-1">{s.desc}</p>
                  <ul className="space-y-2">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-[12px] text-[var(--ink-muted)]">
                        <Check className="w-3 h-3 text-[var(--forest)] shrink-0 mt-0.5" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
            {/* CTA tile */}
            <FadeUp delay={services.length * 35}>
              <Link
                to="/contact"
                className="bg-[var(--forest)] rounded-[1.25rem] p-7 h-full flex flex-col justify-between group hover:bg-[var(--forest-dk)] transition-all duration-300 hover:-translate-y-1 min-h-[260px]"
              >
                <p className="label text-[var(--bg)]/60 mb-4">Next Step</p>
                <div>
                  <p className="font-serif text-xl md:text-2xl text-[var(--bg)] mb-3">Start a project</p>
                  <p className="text-[13px] text-[var(--bg)]/70 leading-relaxed mb-6">Tell us your site and ambitions. We'll recommend the right path.</p>
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--bg)]">
                    Contact us <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

    </main>
  )
}
