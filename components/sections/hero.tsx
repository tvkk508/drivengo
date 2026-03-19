'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, Phone } from 'lucide-react'

const stats = [
  { value: '5 000+', label: 'Перевезено авто' },
  { value: '89', label: 'Регионов' },
  { value: '5', label: 'Лет на рынке' },
]

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const handleScroll = () => {
      const scrolled = window.scrollY
      const parallaxElements = hero.querySelectorAll('[data-parallax]')
      parallaxElements.forEach((el) => {
        const speed = parseFloat((el as HTMLElement).dataset.parallax || '0.5')
        ;(el as HTMLElement).style.transform = `translateY(${scrolled * speed}px)`
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-navy via-midnight-navy to-deep-steel" />
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(249, 115, 22, 0.4) 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
          data-parallax="0.1"
        />
      </div>

      {/* Subtle accent glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-signal-orange/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pt-32 pb-24">
        <div className="flex flex-col items-start">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-graphite/60 border border-white/[0.06] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-delivery-green animate-subtle-pulse" />
            <span className="text-xs text-muted-slate font-medium tracking-wide uppercase">
              Работаем по всей России
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,4.5rem)] text-snow-white leading-[1.1] tracking-[-0.02em] max-w-4xl">
            Перевозка автомобилей{' '}
            <span className="text-signal-orange">автовозом</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg sm:text-xl text-muted-slate max-w-2xl leading-relaxed">
            Работаем с частными клиентами, дилерами и компаниями. 
            Договор, страхование и контроль на каждом этапе.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Button
              size="lg"
              className="bg-signal-orange hover:bg-signal-orange/90 text-midnight-navy font-semibold h-14 px-8 text-base rounded-xl glow-orange transition-all duration-200"
            >
              Рассчитать стоимость
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/10 bg-white/[0.02] hover:bg-white/[0.05] text-snow-white h-14 px-8 text-base rounded-xl transition-all duration-200"
            >
              <Phone className="w-4 h-4 mr-2" />
              +7 900 123-45-67
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-20 pt-10 border-t border-white/[0.06] w-full">
            <div className="flex flex-wrap gap-x-16 gap-y-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display font-bold text-3xl sm:text-4xl text-snow-white tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-slate">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs text-muted-slate/60 tracking-wide uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-muted-slate/40 to-transparent" />
        </div>
      </div>
    </section>
  )
}
