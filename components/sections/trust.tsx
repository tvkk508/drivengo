'use client'

import { useEffect, useRef, useState } from 'react'
import { FileText, Camera, Headphones, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

const trustFactors = [
  {
    icon: FileText,
    title: 'Работаем по договору',
    description: 'Официальное оформление каждой перевозки с полной ответственностью',
  },
  {
    icon: Camera,
    title: 'Фотоотчёт',
    description: 'Фиксируем состояние авто при погрузке, в пути и при выгрузке',
  },
  {
    icon: Shield,
    title: 'Страхование',
    description: 'Полная страховка на весь маршрут перевозки',
  },
  {
    icon: Headphones,
    title: 'Поддержка 24/7',
    description: 'Всегда на связи для отслеживания и решения вопросов',
  },
]

const stats = [
  { value: 5000, suffix: '+', label: 'Автомобилей' },
  { value: 89, suffix: '', label: 'Регионов' },
  { value: 5, suffix: '+', label: 'Лет опыта' },
  { value: 200, suffix: '+', label: 'Партнёров' },
]

function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      setCount(Math.floor(progress * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return { count, ref }
}

function StatItem({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { count, ref } = useCountUp(stat.value)

  return (
    <div ref={ref} className="text-center">
      <div className="font-display font-bold text-4xl sm:text-5xl text-snow-white tabular-nums">
        {count.toLocaleString('ru-RU')}
        <span className="text-signal-orange">{stat.suffix}</span>
      </div>
      <div className="mt-2 text-sm text-muted-slate">{stat.label}</div>
    </div>
  )
}

export function Trust() {
  return (
    <section className="relative py-32 sm:py-40 bg-deep-steel">
      {/* Section divider top */}
      <div className="absolute top-0 inset-x-0 section-divider" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pb-20 border-b border-white/[0.06]">
          {stats.map((stat, index) => (
            <StatItem key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Trust factors */}
        <div className="pt-20">
          <div className="mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-snow-white tracking-tight">
              Почему нам доверяют
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
            {trustFactors.map((factor, index) => (
              <div
                key={factor.title}
                className="group flex gap-5"
              >
                <div className="shrink-0 w-11 h-11 rounded-lg bg-graphite/80 flex items-center justify-center border border-white/[0.04] group-hover:border-signal-orange/20 transition-colors duration-300">
                  <factor.icon className="w-5 h-5 text-signal-orange" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-snow-white">
                    {factor.title}
                  </h3>
                  <p className="mt-1.5 text-muted-slate text-sm leading-relaxed">
                    {factor.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
