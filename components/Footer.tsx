const links = [
  { label: 'О нас',    href: '#about'    },
  { label: 'Услуги',   href: '#services' },
  { label: 'Команда',  href: '#why'      },
  { label: 'Контакты', href: '#contacts' },
]

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-forest-500 flex items-center justify-center">
                <span className="font-display font-bold text-xs text-white">MN</span>
              </div>
              <span className="font-display font-black text-xl">Farm</span>
            </div>
            <p className="text-forest-300 text-sm max-w-xs leading-relaxed">
              Здоровье — в каждой упаковке. Производство и продажа лекарственных препаратов.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map(l => (
              <a key={l.href} href={l.href}
                className="text-forest-300 text-sm hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA pill */}
          <a href="#contacts"
            className="btn-pill px-6 py-2.5 bg-forest-500 text-white text-sm hover:bg-forest-400 transition-colors shrink-0">
            Связаться
          </a>
        </div>

        <div className="border-t border-forest-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-forest-500 text-xs">
            © {new Date().getFullYear()} MN Farm. Все права защищены.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-forest-500 text-xs hover:text-forest-300 transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-forest-500 text-xs hover:text-forest-300 transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
