'use client'
import { useState, useEffect } from 'react'

const links = [
  { label: 'О нас',    href: '#about'    },
  { label: 'Услуги',   href: '#services' },
  { label: 'Команда',  href: '#why'      },
  { label: 'Контакты', href: '#contacts' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? 'py-3' : 'py-5'
    }`}>
      {/* Floating pill container */}
      <div className={`max-w-5xl mx-auto px-4 transition-all duration-300 ${
        scrolled ? 'px-4' : 'px-6'
      }`}>
        <div className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-forest-900/5 border border-forest-100'
            : 'bg-white/30 backdrop-blur-sm border border-white/40'
        }`}>

          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-forest-600 flex items-center justify-center shadow group-hover:scale-110 transition-transform">
              <span className="text-white font-display font-bold text-xs">MN</span>
            </div>
            <span className={`font-display font-bold text-lg transition-colors ${
              scrolled ? 'text-forest-800' : 'text-white'
            }`}>Farm</span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-7">
            {links.map(l => (
              <a key={l.href} href={l.href}
                className={`nav-item text-sm font-medium transition-colors ${
                  scrolled ? 'text-gray-600 hover:text-forest-700' : 'text-white/90 hover:text-white'
                }`}>
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a href="#contacts"
            className="hidden md:inline-flex btn-pill px-5 py-2 text-sm bg-forest-600 text-white hover:bg-forest-700 hover:shadow-md hover:shadow-forest-600/30 hover:-translate-y-px">
            Записаться
          </a>

          {/* Burger */}
          <button
            className={`md:hidden flex flex-col gap-1.5 ${scrolled ? 'text-forest-700' : 'text-white'}`}
            onClick={() => setMenuOpen(v => !v)}
          >
            <span className={`block w-5 h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
            <span className={`block w-5 h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`}/>
            <span className={`block w-5 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`md:hidden mx-4 mt-2 overflow-hidden transition-all duration-300 rounded-3xl ${
        menuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <nav className="bg-white/95 backdrop-blur-xl border border-forest-100 rounded-3xl px-6 py-5 flex flex-col gap-4 shadow-xl">
          {links.map(l => (
            <a key={l.href} href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 font-medium hover:text-forest-600 transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#contacts" onClick={() => setMenuOpen(false)}
            className="btn-pill text-center py-2.5 bg-forest-600 text-white hover:bg-forest-700 transition-colors">
            Записаться
          </a>
        </nav>
      </div>
    </header>
  )
}
