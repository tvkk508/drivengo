'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const popularRoutes = [
  { from: 'Москва', to: 'Краснодар', time: '2-3 дня' },
  { from: 'Москва', to: 'Санкт-Петербург', time: '1-2 дня' },
  { from: 'Москва', to: 'Екатеринбург', time: '3-4 дня' },
  { from: 'Москва', to: 'Новосибирск', time: '5-7 дней' },
  { from: 'Москва', to: 'Владивосток', time: '12-15 дней' },
  { from: 'Санкт-Петербург', to: 'Сочи', time: '3-4 дня' },
]

const cities = [
  { name: 'Москва', x: 22, y: 42, isMain: true },
  { name: 'Санкт-Петербург', x: 18, y: 32 },
  { name: 'Краснодар', x: 24, y: 58, isMain: true },
  { name: 'Казань', x: 32, y: 40 },
  { name: 'Екатеринбург', x: 40, y: 38 },
  { name: 'Новосибирск', x: 55, y: 42 },
  { name: 'Красноярск', x: 62, y: 40 },
  { name: 'Иркутск', x: 72, y: 44 },
  { name: 'Владивосток', x: 92, y: 48, isMain: true },
  { name: 'Сочи', x: 22, y: 62 },
  { name: 'Ростов-на-Дону', x: 26, y: 54 },
  { name: 'Самара', x: 34, y: 44 },
  { name: 'Челябинск', x: 42, y: 40 },
  { name: 'Омск', x: 48, y: 40 },
  { name: 'Калининград', x: 10, y: 38 },
]

export function Geography() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null)

  return (
    <section id="geography" className="relative py-32 sm:py-40 bg-midnight-navy">
      {/* Section divider top */}
      <div className="absolute top-0 inset-x-0 section-divider" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-snow-white tracking-tight">
            География перевозок
          </h2>
          <p className="mt-4 text-muted-slate text-lg">
            Доставляем автомобили по всей России — от Калининграда до Владивостока
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Map */}
          <div className="lg:col-span-3 relative aspect-[4/3] rounded-2xl bg-deep-steel/60 border border-white/[0.04] overflow-hidden">
            <svg
              viewBox="0 0 100 80"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Simplified Russia shape */}
              <path
                d="M5 35 Q 10 30 15 32 L 25 28 Q 35 25 45 26 L 60 28 Q 75 30 90 35 L 95 40 Q 98 45 95 50 L 85 55 Q 70 58 55 56 L 40 54 Q 25 52 15 50 L 8 45 Q 3 40 5 35 Z"
                fill="url(#russia-fill)"
                stroke="rgba(139, 148, 158, 0.1)"
                strokeWidth="0.3"
              />

              {/* Route lines from Moscow */}
              <g stroke="rgba(88, 166, 255, 0.2)" strokeWidth="0.2">
                <line x1="22" y1="42" x2="92" y2="48" />
                <line x1="22" y1="42" x2="24" y2="58" />
                <line x1="22" y1="42" x2="18" y2="32" />
                <line x1="22" y1="42" x2="55" y2="42" />
                <line x1="22" y1="42" x2="40" y2="38" />
              </g>

              {/* City points */}
              {cities.map((city) => (
                <g
                  key={city.name}
                  onMouseEnter={() => setHoveredCity(city.name)}
                  onMouseLeave={() => setHoveredCity(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={city.isMain ? 1.8 : 1.2}
                    fill={city.name === 'Москва' ? '#F97316' : city.isMain ? '#3FB950' : '#58A6FF'}
                    className={cn(
                      'transition-all duration-200',
                      hoveredCity === city.name && 'transform scale-[1.5]'
                    )}
                  />
                  {city.isMain && (
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r="3"
                      fill="none"
                      stroke={city.name === 'Москва' ? '#F97316' : '#3FB950'}
                      strokeWidth="0.3"
                      opacity="0.3"
                    />
                  )}
                </g>
              ))}

              <defs>
                <linearGradient id="russia-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(22, 27, 34, 0.8)" />
                  <stop offset="100%" stopColor="rgba(13, 17, 23, 0.9)" />
                </linearGradient>
              </defs>
            </svg>

            {/* Hovered city tooltip */}
            {hoveredCity && (
              <div className="absolute top-4 left-4 px-3 py-1.5 bg-graphite/90 rounded-lg text-sm text-snow-white border border-white/[0.06]">
                {hoveredCity}
              </div>
            )}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 flex items-center gap-5 text-xs text-muted-slate">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-signal-orange" />
                <span>Москва</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-delivery-green" />
                <span>Хабы</span>
              </div>
            </div>
          </div>

          {/* Popular routes */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-muted-slate uppercase tracking-wider mb-6">
              Популярные направления
            </h3>
            <div className="space-y-2">
              {popularRoutes.map((route) => (
                <div
                  key={`${route.from}-${route.to}`}
                  className="group flex items-center justify-between py-3.5 px-4 rounded-xl bg-deep-steel/40 border border-white/[0.04] hover:border-white/[0.08] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-snow-white">{route.from}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-slate" />
                    <span className="text-snow-white">{route.to}</span>
                  </div>
                  <span className="text-xs text-muted-slate">{route.time}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-signal-orange text-sm font-medium hover:underline underline-offset-4"
              >
                Рассчитать другой маршрут
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
