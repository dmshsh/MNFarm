import FadeIn from './FadeIn'
import { ShieldCheck, Zap, HeartHandshake, Globe, Truck, Clock } from 'lucide-react'

const items = [
  { icon: ShieldCheck,    title: 'Сертифицированное производство', desc: 'Все препараты соответствуют международному стандарту GMP и проходят независимую сертификацию.',        color: 'bg-forest-100 text-forest-700' },
  { icon: Zap,            title: 'Быстрая обработка заказов',       desc: 'Оптовые заказы обрабатываем в течение 24 часов. Розничные клиенты получают товар в день обращения.',  color: 'bg-amber-100 text-amber-700'   },
  { icon: HeartHandshake, title: 'Долгосрочное партнёрство',         desc: 'Строим отношения, а не просто продаём. Гибкие условия, программы лояльности и персональный подход.', color: 'bg-rose-100 text-rose-600'     },
  { icon: Globe,          title: 'Широкий ассортимент',              desc: 'Более 500 наименований — собственные препараты и продукция ведущих партнёров.',                        color: 'bg-blue-100 text-blue-700'     },
  { icon: Truck,          title: 'Надёжная логистика',               desc: 'Собственный парк для доставки по городу и налаженная цепочка для региональных отгрузок.',             color: 'bg-violet-100 text-violet-700' },
  { icon: Clock,          title: 'Работаем без выходных',            desc: 'Горячая линия и служба поддержки клиентов работают 7 дней в неделю.',                                 color: 'bg-teal-100 text-teal-700'     },
]

export default function WhyUs() {
  return (
    <section id="why" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <FadeIn>
            <span className="section-label mb-4 inline-flex">Наши преимущества</span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 leading-tight mt-4">
              Почему нам<br />доверяют
            </h2>
          </FadeIn>
          <FadeIn delay={0.15} direction="right">
            <p className="text-gray-500 leading-relaxed">
              За годы работы мы выстроили систему, в которой качество, скорость и
              забота о клиенте — не лозунги, а измеримые показатели. Каждый из этих
              принципов подкреплён реальными процессами и стандартами.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, title, desc, color }, i) => (
            <FadeIn key={title} delay={i * 0.08}>
              <div className="soft-card p-7 h-full flex flex-col gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-forest-900 text-base mb-2">{title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
