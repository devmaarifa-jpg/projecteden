import { Mail, Phone, MessageCircle, MapPin, Clock, ArrowUpRight } from 'lucide-react'
import FadeUp from '../components/FadeUp'

const Instagram = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
)

const Linkedin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
)

const Facebook = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    title: 'Send a message',
    detail: 'projectedenke@outlook.com',
    sub: 'We reply within 2 working days',
    href: 'mailto:projectedenke@outlook.com',
  },
  {
    icon: Phone,
    label: 'Call',
    title: 'Speak directly',
    detail: '+254 715 228 378',
    sub: 'Mon\u2013Fri, 8am\u20136pm EAT',
    href: 'tel:+254715228378',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    title: 'Quick chat',
    detail: '+254 797 249 571',
    sub: 'For fast questions & updates',
    href: 'https://wa.me/254797249571',
    external: true,
  },
]

const socials = [
  { icon: Instagram, label: 'Instagram', handle: '@projecteden.la', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', handle: 'Project Eden LA', href: '#' },
  { icon: Facebook, label: 'Facebook', handle: 'Project Eden Studio', href: '#' },
]

export default function Contact() {
  return (
    <main>

      {/* --- HERO --------------------------------------------------- */}
      <section
        className="relative h-[65vh] min-h-[440px] flex items-end bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: "url('/portfolio/ericks-residence/Rev1_30 - Photo_16 - Photo.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="wrap relative z-10 pb-14 md:pb-20 flex flex-col items-center text-center">
          <p className="anim anim-1 label text-white/50 mb-5">Get in Touch</p>
          <h1 className="display text-white max-w-4xl mx-auto">
            <span className="anim anim-2 block">Tell us what</span>
            <span className="anim anim-3 block" style={{ color: 'var(--gold-fixed)' }}>your site</span>
            <span className="anim anim-4 block">could become.</span>
          </h1>
        </div>
      </section>

      {/* --- CONTACT HUB -------------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <FadeUp>
            <div className="max-w-2xl mb-16">
              <p className="label-accent mb-4">Start the conversation</p>
              <h2 className="display-sm mb-5">Choose how<br />to reach us.</h2>
              <p className="text-[var(--ink-muted)] text-sm leading-relaxed max-w-md">
                Whether it's a new project, a quick question, or a site you've been thinking about � we'd love to hear from you.
              </p>
            </div>
          </FadeUp>

          {/* Contact Method Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-20">
            {contactMethods.map(({ icon: Icon, label, title, detail, sub, href, external }, i) => (
              <FadeUp key={label} delay={i * 90}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group card flex flex-col p-8 h-full hover:border-[var(--forest)] transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-11 h-11 rounded-xl bg-[var(--forest-lt)] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[var(--forest)]" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[var(--ink-muted)] group-hover:text-[var(--forest)] transition-colors" />
                  </div>
                  <p className="label-accent mb-2">{label}</p>
                  <p className="font-serif text-xl md:text-2xl mb-3 group-hover:text-[var(--forest)] transition-colors duration-300">
                    {title}
                  </p>
                  <p className="text-sm font-medium text-[var(--ink)] mb-1">{detail}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{sub}</p>
                </a>
              </FadeUp>
            ))}
          </div>

          {/* Studio meta row */}
          <FadeUp delay={280}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-[var(--rule)]">
              {[
                { icon: MapPin, label: 'Location', value: 'Nairobi, Kenya' },
                { icon: Clock, label: 'Hours', value: 'Mon\u2013Fri, 8am\u20136pm EAT' },
                { icon: Phone, label: 'Phone', value: '+254 715 228 378' },
                { icon: Mail, label: 'Email', value: 'projectedenke@outlook.com' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--surface)] border border-[var(--rule)] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                  </div>
                  <div>
                    <p className="label mb-1">{label}</p>
                    <p className="text-sm text-[var(--ink-mid)]">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* --- SOCIAL ------------------------------------------------- */}
      <section className="py-16 border-t border-[var(--rule)]">
        <div className="wrap">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
              <div>
                <p className="label mb-2">Follow Our Work</p>
                <p className="text-[var(--ink-muted)] text-sm">Stay updated with ongoing projects and studio life.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {socials.map(({ icon: Icon, label, handle, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="group flex items-center gap-2.5 px-4 py-2.5 card hover:border-[var(--forest)] transition-all duration-200"
                  >
                    <Icon className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--forest)] transition-colors" />
                    <span className="text-[13px] text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors">{handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* --- PROCESS STEPS ------------------------------------------ */}
      <section className="bg-[var(--surface)] py-16 md:py-20 border-t border-[var(--rule)]">
        <div className="wrap">
          <FadeUp>
            <p className="label mb-10">What Happens Next</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {[
                ['01', 'Reach out via email, call or WhatsApp'],
                ['02', 'Introductory consultation call'],
                ['03', 'Site visit & project brief'],
                ['04', 'Proposal & next steps'],
              ].map(([step, label]) => (
                <div key={step} className="card card-hover p-7">
                  <p className="font-serif text-4xl text-[var(--gold)] mb-3 leading-none">{step}</p>
                  <p className="text-[14px] text-[var(--ink-muted)] leading-relaxed">{label}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

    </main>
  )
}
