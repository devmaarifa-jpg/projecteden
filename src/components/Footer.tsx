import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const navCols = [
  {
    title: 'Work',
    links: [
      { label: 'All Projects', path: '/projects' },
      { label: 'Residential', path: '/projects' },
      { label: 'Public & Urban', path: '/projects' },
      { label: 'Ecological', path: '/projects' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { label: 'Services', path: '/services' },
      { label: 'About Us', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[var(--forest-dk)] text-white">

      {/* CTA band */}
      <div className="wrap pt-20 md:pt-28 pb-16 border-b border-[var(--rule-dk)]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="max-w-2xl">
            <p className="label text-[var(--forest-lt)] mb-6">Begin Your Project</p>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight text-white">
              Your site has<br />
              <em className="italic" style={{ color: 'var(--gold-fixed)' }}>a story to tell.</em>
            </h2>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="btn-white">
              Schedule a Consultation
            </Link>
            <Link to="/projects" className="btn-ghost-white">
              View Our Work
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-block mb-2 -mt-3">
              <img
                src="/logo/eden-logo-white.png"
                alt="Project Eden"
                className="h-[90px] w-auto object-contain"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/logo/eden-logo.png' }}
              />
            </Link>
            <p className="text-white/60 text-[15px] leading-relaxed max-w-xs mb-8">
              Landscape architecture studio designing ecologically intelligent environments across East Africa.
            </p>
            <div className="space-y-1 text-[15px] text-white/80 font-medium">
              <p>Nairobi, Kenya</p>
              <p>+254 715 228 378</p>
              <a href="mailto:projectedenke@outlook.com" className="block hover:text-[var(--gold-fixed)] transition-colors">
                projectedenke@outlook.com
              </a>
            </div>
          </div>

          {/* Nav columns */}
          <div className="md:col-span-7 grid grid-cols-2 gap-10">
            {navCols.map((col) => (
              <div key={col.title}>
                <p className="text-[17px] font-semibold text-white mb-6">{col.title}</p>
                <ul className="space-y-4">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.path}
                        className="text-[15px] text-white/55 hover:text-[var(--gold-fixed)] transition-colors inline-flex items-center gap-1 group"
                      >
                        {item.label}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="wrap pb-8 flex flex-col sm:flex-row sm:items-center gap-3 border-t border-[var(--rule-dk)] pt-6">
        <p className="text-[11px] text-white/35 tracking-wide">
          &copy; {new Date().getFullYear()} Project Eden Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
