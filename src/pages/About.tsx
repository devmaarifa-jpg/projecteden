import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import FadeUp from '../components/FadeUp'

const team = [
  {
    name: 'Gad Maina',
    role: 'Founder & CEO',
    bio: 'Leads studio direction with close attention to site narrative and long-term ecological value.',
    tag: 'Vision & Direction',
  },
  {
    name: 'Laura Lumasei',
    role: 'Co-Founder & Principal Designer',
    bio: 'Leads design language across projects, combining planting intelligence and material restraint.',
    tag: 'Landscape Design',
  },
  {
    name: 'Ashleigh Cateline',
    role: 'Co-Founder & Studio Administrator',
    bio: 'Stewards client communication, programme coordination, and project delivery systems.',
    tag: 'Client Relations',
  },
]

const values = [
  {
    num: '01',
    title: 'Ecology First',
    desc: 'Every design move is tested against biodiversity, soil health, and water resilience before aesthetics.',
  },
  {
    num: '02',
    title: 'Client Partnership',
    desc: 'The strongest landscapes are co-authored with the people who live in them.',
  },
  {
    num: '03',
    title: 'Material Integrity',
    desc: 'We specify durable, climate-fit materials with clear origin and long-term relevance.',
  },
]

export default function About() {
  return (
    <main>

      {/* --- HERO --------------------------------------------------- */}
      <section className="relative h-[75vh] min-h-[480px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/portfolio/kabarak-residence/img64.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent" />
        <div className="wrap relative z-10 pb-16 md:pb-20 flex flex-col items-center text-center">
          <p className="anim anim-1 label text-white/50 mb-5">The Studio</p>
          <h1 className="display text-white max-w-4xl mx-auto">
            <span className="anim anim-2 block">Designing</span>
            <span className="anim anim-3 block" style={{ color: 'var(--gold-fixed)' }}>landscapes</span>
            <span className="anim anim-4 block">with a long view.</span>
          </h1>
        </div>
      </section>

      {/* --- STATS BAR ---------------------------------------------- */}
      <div className="bg-[var(--surface)] border-b border-[var(--rule)] py-14 md:py-16">
        <div className="wrap grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-5">
          {[
            { v: '2023', l: 'Founded' },
            { v: '15+', l: 'Commissions' },
            { v: '3', l: 'Team Members' },
            { v: 'Kenya', l: 'Primary Region' },
          ].map(({ v, l }) => (
            <div key={l} className="card card-hover px-8 py-7">
              <p className="font-serif text-3xl md:text-4xl font-light leading-none mb-2" style={{ color: 'var(--gold)' }}>{v}</p>
              <p className="text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- MISSION ------------------------------------------------ */}
      <section className="section border-b border-[var(--rule)]">
        <div className="wrap">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-20 items-start">
            <FadeUp className="lg:col-span-5">
              <p className="label-accent mb-5">Our Mission</p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] mb-6">
                Nairobi-based.<br />Ecologically grounded.
              </h2>
              <div className="border-l-2 border-[var(--forest)] pl-5 mb-8">
                <p className="font-serif text-lg md:text-xl italic text-[var(--ink-mid)] leading-relaxed">
                  "We design for what a site can become in ten years, not just what photographs well this season."
                </p>
              </div>
              <Link to="/contact" className="btn-solid">
                Work With Us <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </FadeUp>

            <FadeUp delay={120} className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-3">
                <div className="img-hover overflow-hidden" style={{ height: '300px' }}>
                  <img src="/portfolio/ericks-residence/Rev1_8 - Photo.jpg" alt="Eden work" className="w-full h-full object-cover" />
                </div>
                <div className="img-hover overflow-hidden" style={{ height: '300px' }}>
                  <img src="/portfolio/kabarak-residence/img225.jpg" alt="Eden work" className="w-full h-full object-cover" />
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* --- VALUES ------------------------------------------------- */}
      <section className="section border-b border-[var(--rule)]">
        <div className="wrap">
          <FadeUp>
            <div className="flex items-end justify-between mb-12 pb-5 border-b border-[var(--rule)]">
              <div>
                <p className="label mb-3">How We Work</p>
                <h2 className="font-serif text-3xl md:text-4xl">Our values</h2>
              </div>
            </div>
          </FadeUp>
          <div className="grid sm:grid-cols-3 gap-5">
            {values.map(({ num, title, desc }, i) => (
              <FadeUp key={num} delay={i * 80}>
                <div className="card card-hover p-8 h-full hover:bg-[var(--surface)] transition-colors duration-300">
                  <span className="label text-[var(--gold)] block mb-5">{num}</span>
                  <h3 className="font-serif text-xl md:text-2xl mb-4">{title}</h3>
                  <p className="text-[13px] text-[var(--ink-muted)] leading-relaxed">{desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* --- TEAM --------------------------------------------------- */}
      <section className="section border-b border-[var(--rule)]" id="team">
        <div className="wrap">
          <FadeUp>
            <div className="flex items-end justify-between mb-12 pb-5 border-b border-[var(--rule)]">
              <div>
                <p className="label mb-3">The Team</p>
                <h2 className="font-serif text-3xl md:text-4xl">People behind the work</h2>
              </div>
            </div>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-5">
            {team.map((member, i) => (
              <FadeUp key={member.name} delay={i * 80}>
                <div className="card card-hover p-8 h-full hover:bg-[var(--surface)] transition-colors duration-300">
                  <p className="label text-[var(--forest)] mb-5">{member.tag}</p>
                  <h3 className="font-serif text-xl md:text-2xl mb-1">{member.name}</h3>
                  <p className="text-[12px] font-semibold tracking-wide uppercase text-[var(--gold)] mb-5">{member.role}</p>
                  <div className="w-8 h-px bg-[var(--rule)] mb-5" />
                  <p className="text-[13px] text-[var(--ink-muted)] leading-relaxed">{member.bio}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA ---------------------------------------------------- */}
      <section className="bg-[var(--surface)] py-20 md:py-28 text-center border-t border-[var(--rule)]">
        <FadeUp>
          <div className="wrap max-w-2xl mx-auto">
            <p className="label mb-6">Work With Us</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--ink)] mb-6">Bring your landscape vision to life.</h2>
            <p className="text-[var(--ink-muted)] text-[15px] leading-relaxed mb-10 max-w-md mx-auto">
              Share your site, goals, and timeline. We'll shape a design pathway that fits ecological context and project ambition.
            </p>
            <Link to="/contact" className="btn-solid">
              Start a Conversation <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </FadeUp>
      </section>
    </main>
  )
}
