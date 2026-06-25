import FadeIn from './FadeIn'
import { Microscope, Award, Users } from 'lucide-react'

const pillars = [
  { icon: Microscope, title: 'Научный подход',     desc: 'Разработка препаратов на основе клинических исследований и современных фармакологических стандартов.' },
  { icon: Award,      title: 'Международное качество', desc: 'Производство по стандартам GMP — тот же уровень, что у ведущих мировых фармацевтических компаний.' },
  { icon: Users,      title: 'Для людей',          desc: 'Мы думаем о конечном потребителе: доступные цены, широкий ассортимент, профессиональные консультации.' },
]

export default function About() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Top row */}
        <div className="grid md:grid-cols-2 gap-16 items-end mb-20">
          <FadeIn>
            <span className="section-label mb-4 inline-flex">О компании</span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 leading-tight">
              Фармацевтика<br />с человеческим лицом
            </h2>
          </FadeIn>
          <FadeIn delay={0.15} direction="right">
            <p className="text-gray-500 leading-relaxed">
              MN Farm — это команда специалистов, объединённых одной целью: сделать
              качественные лекарства доступными для всех. Мы работаем по всей цепочке —
              от производства до продажи в розницу — и несём ответственность за каждый
              препарат под нашим именем.
            </p>
            <div className="mt-6 flex items-center gap-6">
              <div>
                <p className="font-display font-black text-4xl text-forest-600">2014</p>
                <p className="text-sm text-gray-400">год основания</p>
              </div>
              <div className="w-px h-12 bg-forest-100" />
              <div>
                <p className="font-display font-black text-4xl text-forest-600">500+</p>
                <p className="text-sm text-gray-400">наименований</p>
              </div>
              <div className="w-px h-12 bg-forest-100" />
              <div>
                <p className="font-display font-black text-4xl text-forest-600">3</p>
                <p className="text-sm text-gray-400">направления</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Pillars row */}
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map(({ icon: Icon, title, desc }, i) => (
            <FadeIn key={title} delay={i * 0.12}>
              <div className="soft-card p-8 h-full">
                <div className="w-12 h-12 rounded-2xl bg-forest-50 border border-forest-100 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-forest-600" />
                </div>
                <h3 className="font-display font-bold text-forest-900 text-xl mb-3">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
