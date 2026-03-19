'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { MapPin, Car, Phone, MessageCircle, ArrowRight, CheckCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormData {
  fromCity: string
  toCity: string
  carBrand: string
  carModel: string
  phone: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fromCity: '',
    toCity: '',
    carBrand: '',
    carModel: '',
    phone: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors: Partial<FormData> = {}
    if (!formData.fromCity.trim()) newErrors.fromCity = 'Обязательное поле'
    if (!formData.toCity.trim()) newErrors.toCity = 'Обязательное поле'
    if (!formData.phone.trim()) newErrors.phone = 'Обязательное поле'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="relative py-32 sm:py-40 bg-midnight-navy">
        <div className="absolute top-0 inset-x-0 section-divider" />
        <div className="max-w-lg mx-auto px-6 lg:px-8 text-center">
          <div className="p-8 rounded-2xl bg-deep-steel/60 border border-white/[0.04]">
            <div className="w-14 h-14 rounded-xl bg-delivery-green/10 flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-7 h-7 text-delivery-green" />
            </div>
            <h3 className="font-display font-bold text-xl text-snow-white mb-2">
              Заявка отправлена
            </h3>
            <p className="text-muted-slate text-sm mb-6">
              Мы свяжемся с вами в течение 15 минут
            </p>
            <Button
              onClick={() => {
                setIsSubmitted(false)
                setFormData({ fromCity: '', toCity: '', carBrand: '', carModel: '', phone: '' })
              }}
              variant="outline"
              className="border-white/[0.08] text-muted-slate hover:text-snow-white"
            >
              Отправить ещё заявку
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="relative py-32 sm:py-40 bg-midnight-navy">
      {/* Section divider top */}
      <div className="absolute top-0 inset-x-0 section-divider" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left side - Info */}
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-snow-white tracking-tight">
              Рассчитать стоимость
            </h2>
            <p className="mt-4 text-muted-slate text-lg max-w-md">
              Оставьте заявку, и мы свяжемся с вами в течение 15 минут.
            </p>

            {/* Contact options */}
            <div className="mt-10 space-y-4">
              <a
                href="tel:+79001234567"
                className="flex items-center gap-4 p-4 rounded-xl bg-deep-steel/40 border border-white/[0.04] hover:border-white/[0.08] transition-colors group"
              >
                <div className="w-11 h-11 rounded-lg bg-graphite/60 flex items-center justify-center group-hover:bg-signal-orange/10 transition-colors">
                  <Phone className="w-5 h-5 text-signal-orange" />
                </div>
                <div>
                  <div className="text-snow-white font-medium">+7 900 123-45-67</div>
                  <div className="text-muted-slate text-xs mt-0.5">Ежедневно 9:00–21:00</div>
                </div>
              </a>

              <a
                href="https://wa.me/79001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-deep-steel/40 border border-white/[0.04] hover:border-white/[0.08] transition-colors group"
              >
                <div className="w-11 h-11 rounded-lg bg-graphite/60 flex items-center justify-center group-hover:bg-delivery-green/10 transition-colors">
                  <MessageCircle className="w-5 h-5 text-delivery-green" />
                </div>
                <div>
                  <div className="text-snow-white font-medium">WhatsApp</div>
                  <div className="text-muted-slate text-xs mt-0.5">Ответим за 5 минут</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="p-6 sm:p-8 rounded-2xl bg-deep-steel/40 border border-white/[0.04]">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Route */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted-slate mb-2 uppercase tracking-wider">
                    Откуда
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-slate" />
                    <input
                      type="text"
                      name="fromCity"
                      value={formData.fromCity}
                      onChange={handleChange}
                      placeholder="Москва"
                      className={cn(
                        'w-full pl-10 pr-4 py-3 rounded-lg bg-midnight-navy/80 border text-snow-white placeholder:text-muted-slate/60 focus:outline-none focus:ring-1 focus:ring-signal-orange/50 transition-all text-sm',
                        errors.fromCity ? 'border-destructive' : 'border-white/[0.06]'
                      )}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-muted-slate mb-2 uppercase tracking-wider">
                    Куда
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-slate" />
                    <input
                      type="text"
                      name="toCity"
                      value={formData.toCity}
                      onChange={handleChange}
                      placeholder="Краснодар"
                      className={cn(
                        'w-full pl-10 pr-4 py-3 rounded-lg bg-midnight-navy/80 border text-snow-white placeholder:text-muted-slate/60 focus:outline-none focus:ring-1 focus:ring-signal-orange/50 transition-all text-sm',
                        errors.toCity ? 'border-destructive' : 'border-white/[0.06]'
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Car info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted-slate mb-2 uppercase tracking-wider">
                    Марка
                  </label>
                  <div className="relative">
                    <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-slate" />
                    <input
                      type="text"
                      name="carBrand"
                      value={formData.carBrand}
                      onChange={handleChange}
                      placeholder="BMW"
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-midnight-navy/80 border border-white/[0.06] text-snow-white placeholder:text-muted-slate/60 focus:outline-none focus:ring-1 focus:ring-signal-orange/50 transition-all text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-muted-slate mb-2 uppercase tracking-wider">
                    Модель
                  </label>
                  <input
                    type="text"
                    name="carModel"
                    value={formData.carModel}
                    onChange={handleChange}
                    placeholder="X5"
                    className="w-full px-4 py-3 rounded-lg bg-midnight-navy/80 border border-white/[0.06] text-snow-white placeholder:text-muted-slate/60 focus:outline-none focus:ring-1 focus:ring-signal-orange/50 transition-all text-sm"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs text-muted-slate mb-2 uppercase tracking-wider">
                  Телефон
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-slate" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+7 900 123-45-67"
                    className={cn(
                      'w-full pl-10 pr-4 py-3 rounded-lg bg-midnight-navy/80 border text-snow-white placeholder:text-muted-slate/60 focus:outline-none focus:ring-1 focus:ring-signal-orange/50 transition-all text-sm',
                      errors.phone ? 'border-destructive' : 'border-white/[0.06]'
                    )}
                  />
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-signal-orange hover:bg-signal-orange/90 text-midnight-navy font-semibold h-12 rounded-lg glow-orange"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  <>
                    Отправить заявку
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>

              {/* Privacy */}
              <p className="text-xs text-muted-slate/70 text-center">
                Нажимая кнопку, вы соглашаетесь с{' '}
                <a href="#" className="text-muted-slate hover:text-cool-silver underline underline-offset-2">
                  политикой конфиденциальности
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
