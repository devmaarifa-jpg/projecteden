import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import ThemeToggle from './ThemeToggle'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { theme } = useTheme()
  const logoSrc = theme === 'light' ? '/logo/eden-logo.png' : '/logo/eden-logo-white.png'
  const logoFallback = theme === 'light' ? '/logo/eden-logo-white.png' : '/logo/eden-logo.png'

  useEffect(() => setOpen(false), [location])

  return (
    <>
      <header className="fixed top-3 md:top-4 inset-x-0 z-50 px-4 sm:px-6 transition-all duration-500">

        <div className="relative flex items-center h-14 md:h-16">

          {/* Logo - independent of the nav pill, docked to the far left */}
          <Link to="/" className="relative z-20 flex items-center shrink-0">
            <img
              src={logoSrc}
              alt="Project Eden"
              className="h-[88px] sm:h-14 md:h-20 lg:h-28 w-auto object-contain"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = logoFallback }}
            />
          </Link>

          {/* Nav pill - hugs the hamburger on mobile/tablet, centered + full width once desktop nav appears */}
          <div className="absolute right-0 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 lg:w-[60%] lg:min-w-[320px] lg:max-w-3xl">
            <div className="relative flex items-center h-14 md:h-16 pl-4 pr-2 md:pl-5 md:pr-2.5 rounded-full bg-white border border-black/[0.06] shadow-lg shadow-black/[0.15]">

            {/* Desktop Nav */}
            <nav className="hidden lg:flex flex-1 items-center justify-center gap-7">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `text-[13px] transition-colors duration-200 relative group ${
                      isActive ? 'font-semibold text-[var(--primary)]' : 'font-medium text-[var(--primary)] hover:font-semibold'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                        style={{
                          background: 'var(--primary)',
                        }}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* CTA + Hamburger - always pinned to the right edge of the pill */}
            <div className="flex items-center gap-2 lg:ml-0 ml-auto">
              <Link
                to="/contact"
                className="hidden lg:inline-flex items-center px-4 py-1.5 text-[12px] font-medium rounded-full transition-all duration-300"
                style={{ background: 'var(--primary)', color: '#fff' }}
              >
                Begin a Project
              </Link>

              <ThemeToggle className="p-2 text-[var(--primary)] hover:bg-black/[0.04]" />

              <button
                className="lg:hidden p-2 rounded-full transition-colors text-[var(--primary)] hover:bg-black/[0.04]"
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${open ? 'visible' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-80 bg-[var(--surface)] border-l border-[var(--rule)] shadow-2xl transition-transform duration-300 flex flex-col ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-8 py-5 border-b border-[var(--rule)]">
            <img src={logoSrc} alt="Project Eden" className="h-11 w-auto" onError={(e) => { (e.currentTarget as HTMLImageElement).src = logoFallback }} />
            <div className="flex items-center gap-1">
              <ThemeToggle className="p-2 text-[var(--ink-muted)] hover:bg-[var(--rule)]" />
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="w-5 h-5 text-[var(--ink-muted)]" />
              </button>
            </div>
          </div>
          <nav className="px-8 py-8 flex flex-col flex-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `py-4 text-[16px] font-medium border-b border-[var(--rule)] transition-colors ${
                    isActive ? 'text-[var(--forest)]' : 'text-[var(--ink-mid)] hover:text-[var(--forest)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="px-8 py-6 border-t border-[var(--rule)]">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="w-full btn-solid justify-center"
            >
              Begin a Project
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
