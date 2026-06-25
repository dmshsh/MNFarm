import FadeIn from './FadeIn'
import { FlaskConical, Building2, ShoppingBag } from 'lucide-react'

const services = [
  {
    num:   '01',
    icon:  FlaskConical,
    title: 'Производство',
    desc:  'Выпускаем лекарственные препараты на собственной производственной базе, оснащённой современным оборудованием. Каждая серия проходит многоступенчатый контроль качества.',
    tags:  ['Таблетки', 'Сиропы', 'Капсулы', 'Инъекции'],
    bg:    'from-forest-50 to-white',
    numColor: 'text-forest-200',
  },
  {
    num:   '02',
    icon:  Building2,
    title: 'Оптовая торговля',
    desc:  'Поставляем широкий ассортимент медикаментов аптечным сетям, больницам и дистрибьюторам. Гибкая система скидок, персональный менеджер, стабильные отгрузки.',
    tags:  ['Аптеки', 'Клиники', 'Больницы', 'Дистрибьюторы'],
    bg:    'from-sage-50 to-white',
    numColor: 'text-sage-200',
  },
  {
    num:   '03',
    icon:  ShoppingBag,
    title: 'Розничная продажа',
    desc:  'Продаём лекарства напрямую через собственную аптечную сеть. Рецептурные и безрецептурные препараты, витамины, БАДы — всё в одном месте с квалифицированной консультацией.',
    tags:  ['ОТС-препараты', 'Рецептурные', 'Витамины', 'БАДы'],
    bg:    'from-green-50 to-white',
    numColor: 'text-green-200',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-6">

        <FadeIn className="text-center mb-16">
          <span className="section-label mb-4 inline-flex mx-auto">Что мы делаем</span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mt-4">
            Три направления —<br />одна цель
          </h2>
        </FadeIn>

        {/* Horizontal cards */}
        <div className="space-y-5">
          {services.map(({ num, icon: Icon, title, desc, tags, bg, numColor }, i) => (
            <FadeIn key={title} delay={i * 0.1}>
              <div className={`soft-card bg-gradient-to-r ${bg} p-8 flex flex-col md:flex-row gap-8 items-start md:items-center`}>

                {/* Number */}
                <span className={`font-display font-black text-6xl leading-none select-none shrink-0 ${numColor}`}>
                  {num}
                </span>

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-forest-600/10 flex items-center justify-center shrink-0">
                  <Icon size={26} className="text-forest-700" />
                </div>

                {/* Text */}
                <div className="flex-1">
                  <h3 className="font-display font-black text-2xl text-forest-900 mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 max-w-xl">{desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(t => (
                      <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold bg-forest-100 text-forest-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA arrow */}
                <a href="#contacts"
                  className="shrink-0 w-12 h-12 rounded-full bg-forest-600 text-white flex items-center justify-center hover:bg-forest-700 hover:scale-110 transition-all">
                  →
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
