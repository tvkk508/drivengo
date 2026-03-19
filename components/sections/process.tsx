'use client'

import { useEffect, useRef, useState } from 'react'
import { FileText, MessageSquare, Truck, MapPin, Package, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    title: 'Заявка',
    description: 'Оставьте заявку на сайте или напишите в мессенджер',
    icon: FileText,
  },
  {
    number: '02',
    title: 'Согласование',
    description: 'Обсуждаем детали и подписываем договор',
    icon: MessageSquare,
  },
  {
    number: '03',
    title: 'Погрузка',
    description: 'Забираем авто, фиксируем состояние',
    icon: Truck,
  },
  {
    number: '04',
    title: 'Перевозка',
    description: 'Везём по оптимальному маршруту',
    icon: MapPin,
  },
  {
    number: '05',
    title: 'Выгрузка',
    description: 'Доставляем и проверяем состояние',
    icon: Package,
  },
  {
    number: '06',
    title: 'Передача',
    description: 'Подписываем акт приёма-передачи',
    icon: CheckCircle,
  },
]

export function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleScroll = () => {
      const rect = section.getBoundingClientRect()
      const sectionTop = rect.top
      const viewportHeight = window.innerHeight
      
      // Calculate which step should be active based on scroll position
      const progress = Math.max(0, Math.min(1, (viewportHeight * 0.4 - sectionTop) / (rect.height * 0.6)))
      const stepIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length))
      setActiveStep(stepIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="process" ref={sectionRef} className="relative py-32 sm:py-40 bg-midnight-navy">
      {/* Section divider top */}
      <div className="absolute top-0 inset-x-0 section-divider" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-20">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-snow-white tracking-tight">
            Как проходит перевозка
          </h2>
          <p className="mt-4 text-muted-slate text-lg">
            Прозрачный процесс с контролем на каждом этапе
          </p>
        </div>

        {/* Process steps - Vertical timeline */}
        <div className="relative flex flex-col gap-0">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-graphite/50" />
          
          {/* Progress line */}
          <div 
            className="absolute left-5 top-0 w-px bg-signal-orange transition-all duration-500"
            style={{ height: `${((activeStep + 1) / steps.length) * 100}%` }}
          />

          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = index <= activeStep
            const isCurrent = index === activeStep

            return (
              <div
                key={step.number}
                className={cn(
                  'relative flex items-start gap-6 pl-14 py-8 transition-all duration-500',
                  isActive ? 'opacity-100' : 'opacity-40'
                )}
              >
                {/* Circle indicator on the line */}
                <div 
                  className={cn(
                    'absolute left-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-2',
                    isCurrent 
                      ? 'bg-signal-orange/20 border-signal-orange' 
                      : isActive 
                        ? 'bg-graphite border-signal-orange/50' 
                        : 'bg-graphite/50 border-graphite'
                  )}
                >
                  <Icon 
                    className={cn(
                      'w-5 h-5 transition-colors duration-500',
                      isCurrent ? 'text-signal-orange' : isActive ? 'text-snow-white' : 'text-muted-slate'
                    )} 
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span 
                      className={cn(
                        'font-display font-bold text-sm transition-colors duration-500',
                        isCurrent ? 'text-signal-orange' : isActive ? 'text-muted-slate' : 'text-muted-slate/50'
                      )}
                    >
                      {step.number}
                    </span>
                    <h3 
                      className={cn(
                        'font-display font-semibold text-xl transition-colors duration-500',
                        isActive ? 'text-snow-white' : 'text-muted-slate'
                      )}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <p 
                    className={cn(
                      'text-base leading-relaxed transition-colors duration-500',
                      isActive ? 'text-muted-slate' : 'text-muted-slate/60'
                    )}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>


      </div>
    </section>
  )
}
