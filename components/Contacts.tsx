'use client'
import { useState } from 'react'
import FadeIn from './FadeIn'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'

const info = [
  { icon: MapPin, label: 'Адрес',           value: 'г. Алматы, ул. Фармацевтическая, 15' },
  { icon: Phone,  label: 'Телефон',          value: '+7 (727) 123-45-67'                   },
  { icon: Mail,   label: 'Электронная почта',value: 'info@mnfarm.kz'                       },
  { icon: Clock,  label: 'Режим работы',     value: 'Пн–Вс: 9:00 – 20:00'                 },
]

export default function Contacts() {
  const [form, setForm]         = useState({ name: '', email: '', message: '' })
  const [loading, setLoading]   = useState(false)
  const [sent, setSent]         = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1400)
  }

  return (
    <section id="contacts" className="py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-6">

        <FadeIn className="text-center mb-16">
          <span className="section-label mb-4 inline-flex mx-auto">Контакты</span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mt-4">
            Давайте знакомиться
          </h2>
          <p className="text-gray-400 mt-4 max-w-md mx-auto leading-relaxed">
            Оставьте заявку — мы ответим в течение одного рабочего дня и подберём
            оптимальное решение под ваш запрос.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Info side */}
          <FadeIn direction="left">
            <div className="space-y-5">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="soft-card px-6 py-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-forest-100 flex items-center justify-center shrink-0">
                    <Icon size={19} className="text-forest-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                    <p className="text-forest-900 font-semibold text-sm mt-0.5">{value}</p>
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="soft-card overflow-hidden h-44 flex items-center justify-center bg-forest-50 relative">
                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(22,163,74,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(22,163,74,0.4) 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                  }} />
                <div className="relative flex flex-col items-center gap-2 text-forest-600">
                  <div className="w-10 h-10 rounded-full bg-forest-600 flex items-center justify-center shadow-lg">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold">MN Farm на карте</span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="right" delay={0.1}>
            <div className="soft-card p-8 h-full">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <div className="w-20 h-20 rounded-full bg-forest-100 flex items-center justify-center mb-5">
                    <CheckCircle2 size={36} className="text-forest-600" />
                  </div>
                  <h3 className="font-display font-black text-forest-900 text-2xl mb-2">Готово!</h3>
                  <p className="text-gray-400 text-sm max-w-xs">
                    Заявка отправлена. Мы свяжемся с вами в ближайшее время.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="font-display font-black text-forest-900 text-2xl mb-1">Напишите нам</h3>
                  <p className="text-gray-400 text-sm mb-7">Заполните форму и мы ответим быстро</p>

                  <form onSubmit={onSubmit} className="space-y-4">
                    {[
                      { key: 'name',    label: 'Ваше имя',            type: 'text',  placeholder: 'Иван Иванов'          },
                      { key: 'email',   label: 'Email',                type: 'email', placeholder: 'ivan@example.com'     },
                    ].map(({ key, label, type, placeholder }) => (
                      <div key={key}>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5">{label}</label>
                        <input
                          type={type}
                          required
                          placeholder={placeholder}
                          value={(form as any)[key]}
                          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                          className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm text-gray-700
                            placeholder-gray-300 outline-none focus:border-forest-400 focus:ring-2
                            focus:ring-forest-100 transition-all"
                        />
                      </div>
                    ))}

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">Сообщение</label>
                      <textarea
                        rows={4}
                        placeholder="Расскажите о вашем запросе..."
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm text-gray-700
                          placeholder-gray-300 outline-none focus:border-forest-400 focus:ring-2
                          focus:ring-forest-100 transition-all resize-none"
                      />
                    </div>

                    <button type="submit" disabled={loading}
                      className="btn-pill w-full flex items-center justify-center gap-2 py-3.5
                        bg-forest-600 text-white hover:bg-forest-700 hover:shadow-lg
                        hover:shadow-forest-600/25 disabled:opacity-60 transition-all">
                      {loading
                        ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        : <><Send size={15} /> Отправить</>
                      }
                    </button>
                  </form>
                </>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
