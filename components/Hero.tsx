'use client'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Star, CheckCircle } from 'lucide-react'

const badges = [
  { icon: Leaf,         text: 'Натуральный состав'     },
  { icon: Star,         text: 'GMP сертификат'         },
  { icon: CheckCircle,  text: 'Контроль качества'      },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">

      {/* Blob backgrounds */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-forest-200/60 blob-shape -z-10" />
      <div className="absolute top-1/2 -right-24 w-[360px] h-[360px] bg-forest-100/80 blob-shape-2 -z-10" />
      <div className="absolute bottom-0 left-1/3 w-[260px] h-[260px] bg-sage-100 blob-shape -z-10 opacity-60" />

      {/* Decorative dots grid */}
      <div className="absolute top-24 right-40 grid grid-cols-5 gap-3 opacity-20">
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-forest-600" />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 grid md:grid-cols-2 gap-12 items-center w-full">

        {/* Left — content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-label mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-forest-600" />
            Фармацевтика нового поколения
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl font-black text-forest-900 leading-[1.1] mb-6"
          >
            Здоровье —<br />
            <span className="text-forest-600 relative">
              в каждой
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M2 6 Q50 1 100 5 Q150 9 198 4" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6"/>
              </svg>
            </span>{' '}
            упаковке
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-lg leading-relaxed mb-8 max-w-md"
          >
            MN Farm производит и реализует лекарственные препараты, сочетая
            передовые технологии с международными стандартами качества.
            Для вас — опт, розница, консультации.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <a href="#services"
              className="btn-pill inline-flex items-center gap-2 px-7 py-3.5 bg-forest-600 text-white hover:bg-forest-700 hover:shadow-lg hover:shadow-forest-600/25 hover:-translate-y-0.5">
              Наши услуги <ArrowRight size={17} />
            </a>
            <a href="#contacts"
              className="btn-pill inline-flex items-center gap-2 px-7 py-3.5 bg-white text-forest-700 border border-forest-200 hover:border-forest-400 hover:shadow-md hover:-translate-y-0.5">
              Связаться
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-3"
          >
            {badges.map(({ icon: Icon, text }, i) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-forest-100 shadow-sm text-sm text-forest-800 font-medium"
              >
                <Icon size={15} className="text-forest-500" />
                {text}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right — visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex justify-center"
        >
          <div className="relative">
            {/* Main blob card */}
            <div className="relative w-[380px] h-[420px]">
              <div className="absolute inset-0 bg-forest-600 blob-shape shadow-2xl shadow-forest-600/30" />

              {/* Inner content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-10">
                {/* Big number */}
                <div className="text-center">
                  <p className="font-display font-black text-7xl text-white leading-none">10+</p>
                  <p className="text-forest-200 text-sm mt-1">лет на рынке</p>
                </div>
                <div className="h-px w-24 bg-white/20" />
                <div className="grid grid-cols-2 gap-4 w-full">
                  {[
                    { v: '500+', l: 'препаратов' },
                    { v: '1K+',  l: 'клиентов'  },
                    { v: 'GMP',  l: 'стандарт'  },
                    { v: '3',    l: 'направления'},
                  ].map(({ v, l }) => (
                    <div key={l} className="text-center bg-white/10 rounded-2xl py-3 px-2">
                      <p className="font-display font-bold text-xl text-white">{v}</p>
                      <p className="text-forest-200 text-xs mt-0.5">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating card — top right */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-10 bg-white rounded-2xl shadow-xl px-4 py-3 border border-forest-50 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-forest-100 flex items-center justify-center">
                <Leaf size={18} className="text-forest-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-forest-900">Натуральное</p>
                <p className="text-xs text-gray-400">сырьё</p>
              </div>
            </motion.div>

            {/* Floating card — bottom left */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -left-10 bg-white rounded-2xl shadow-xl px-4 py-3 border border-forest-50 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
                <Star size={18} className="text-yellow-500" />
              </div>
              <div>
                <p className="text-xs font-bold text-forest-900">Сертифицировано</p>
                <p className="text-xs text-gray-400">GMP стандарт</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Curved divider */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <ellipse cx="720" cy="60" rx="800" ry="60" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
