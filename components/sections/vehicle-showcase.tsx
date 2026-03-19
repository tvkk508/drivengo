'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin, ArrowRight, CheckCircle, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CaseDetailModal } from '@/components/case-detail-modal'

interface VehicleCase {
  id: number
  brand: string
  model: string
  from: string
  to: string
  days: number
  images?: string[]
}

const vehicles: VehicleCase[] = [
  {
    id: 1,
    brand: 'PORSCHE',
    model: '911 TURBO S',
    from: 'Москва',
    to: 'Краснодар',
    days: 2,
    images: [
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/911-KEDJAS4Zq011sxj92qiA7PIZtLIoaa.png',
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9111-MvhmO5v52CDJRBdxLf5HFRiBn2174t.png',
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9112-78cwNUAm9XGhDmbCJExEtSRzVbcTH0.png',
    ],
  },
  { id: 2, brand: 'Mercedes-Benz', model: 'GLE 450', from: 'Санкт-Петербург', to: 'Сочи', days: 4 },
  { id: 3, brand: 'Audi', model: 'Q8 55 TFSI', from: 'Казань', to: 'Владивосток', days: 12 },
  { id: 4, brand: 'Toyota', model: 'Land Cruiser 300', from: 'Москва', to: 'Екатеринбург', days: 3 },
  { id: 5, brand: 'Lexus', model: 'LX 600', from: 'Владивосток', to: 'Москва', days: 14 },
  { id: 6, brand: 'BMW', model: 'X7 xDrive40i', from: 'Москва', to: 'Новосибирск', days: 5 },
]

function VehicleCard({
  vehicle,
  isActive,
  onOpenDetail,
}: {
  vehicle: VehicleCase
  isActive: boolean
  onOpenDetail?: () => void
}) {
  const isClickable = vehicle.images && vehicle.images.length > 0

  const content = (
    <>
      <div className="flex items-start justify-between mb-5">
        <div>
          <h4 className={cn(
            'font-display font-bold text-xl transition-colors',
            isClickable && isActive ? 'text-snow-white group-hover:text-signal-orange' : 'text-snow-white'
          )}>
            {vehicle.brand}
          </h4>
          <p className="text-muted-slate text-sm mt-0.5">{vehicle.model}</p>
        </div>
        <div className="flex items-center gap-1.5 text-delivery-green text-xs font-medium">
          <CheckCircle className="w-3.5 h-3.5" />
          <span>Доставлен</span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <MapPin className="w-4 h-4 text-signal-orange shrink-0" />
        <span className="text-cool-silver">{vehicle.from}</span>
        <ArrowRight className="w-3.5 h-3.5 text-muted-slate shrink-0" />
        <span className="text-cool-silver">{vehicle.to}</span>
        <span className="text-muted-slate ml-auto">{vehicle.days} {vehicle.days < 5 ? 'дня' : 'дней'}</span>
      </div>

      {isClickable && isActive && (
        <div className="mt-4 flex items-center gap-2 text-xs text-signal-orange/70 group-hover:text-signal-orange transition-colors">
          <Eye className="w-3.5 h-3.5" />
          <span>Смотреть фотоотчёт</span>
        </div>
      )}
    </>
  )

  if (isClickable) {
    return (
      <button
        onClick={onOpenDetail}
        className={cn(
          'group w-full text-left p-6 rounded-2xl transition-all duration-500 border',
          isActive
            ? 'bg-deep-steel border-white/[0.08] hover:border-signal-orange/30 cursor-pointer'
            : 'bg-transparent border-transparent opacity-40 cursor-default',
          isActive && 'hover:bg-deep-steel/90 active:scale-[0.98]'
        )}
      >
        {content}
      </button>
    )
  }

  return (
    <div
      className={cn(
        'p-6 rounded-2xl transition-all duration-500 border',
        isActive
          ? 'bg-deep-steel border-white/[0.08]'
          : 'bg-transparent border-transparent opacity-40'
      )}
    >
      {content}
    </div>
  )
}

function CarrierVisual({ loadedVehicles }: { loadedVehicles: number }) {
  // Upper deck positions (3 cars) - aligned to the sloped upper ramp
  // The upper ramp rises from right to left, so positions follow that slope
  const upperDeckPositions = [
    { left: '25%', top: '30%', width: '20%', height: '10%' },
    { left: '50%', top: '30%', width: '20%', height: '10%' },
    { left: '75%', top: '30%', width: '20%', height: '10%' },
  ]
  
  // Lower deck positions (3 cars) - aligned to the horizontal lower platform
  // The lower deck sits just above the wheels, relatively level
  const lowerDeckPositions = [
    { left: '25%', top: '42%', width: '20%', height: '10%' },
    { left: '50%', top: '45%', width: '20%', height: '10%' },
    { left: '75%', top: '45%', width: '20%', height: '10%' },
  ]

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Truck image container */}
      <div className="relative">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260319_1635_Image%20Generation_simple_compose_01km3bpxvvf8drsy01ypeq9pbk-PlKotEeVsuzuoQNwUSZSVgf5esAtpy.png"
          alt="Car carrier truck"
          className="w-full h-auto"
        />
        
        {/* Upper deck car slots (3 cars) - following the ramp slope */}
        {upperDeckPositions.map((pos, index) => {
          const isLoaded = index < Math.min(loadedVehicles, 3)
          return (
            <div
              key={`upper-${index}`}
              className={cn(
                'absolute rounded-sm transition-all duration-700',
                isLoaded 
                  ? 'bg-signal-orange/15 border border-signal-orange/50 shadow-[0_0_12px_rgba(249,115,22,0.2)]' 
                  : 'bg-midnight-navy/40 border border-dashed border-muted-slate/20'
              )}
              style={{
                left: pos.left,
                top: pos.top,
                width: pos.width,
                height: pos.height,
              }}
            >
              {isLoaded && (
                <div className="absolute inset-1 bg-signal-orange/20 rounded-sm" />
              )}
            </div>
          )
        })}

        {/* Lower deck car slots (3 cars) - on the level platform */}
        {lowerDeckPositions.map((pos, index) => {
          const vehicleIndex = index + 3
          const isLoaded = vehicleIndex < loadedVehicles
          return (
            <div
              key={`lower-${index}`}
              className={cn(
                'absolute rounded-sm transition-all duration-700',
                isLoaded 
                  ? 'bg-signal-orange/15 border border-signal-orange/50 shadow-[0_0_12px_rgba(249,115,22,0.2)]' 
                  : 'bg-midnight-navy/40 border border-dashed border-muted-slate/20'
              )}
              style={{
                left: pos.left,
                top: pos.top,
                width: pos.width,
                height: pos.height,
              }}
            >
              {isLoaded && (
                <div className="absolute inset-1 bg-signal-orange/20 rounded-sm" />
              )}
            </div>
          )
        })}
      </div>

      {/* Loading progress text */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <div className="flex gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                'w-2 h-2 rounded-full transition-all duration-300',
                i < loadedVehicles ? 'bg-signal-orange' : 'bg-graphite'
              )}
            />
          ))}
        </div>
        <span className="text-sm text-muted-slate">
          {loadedVehicles} из 6 загружено
        </span>
      </div>
    </div>
  )
}

export function VehicleShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeVehicleIndex, setActiveVehicleIndex] = useState(0)
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleCase | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleScroll = () => {
      const rect = section.getBoundingClientRect()
      const sectionHeight = section.offsetHeight
      const viewportHeight = window.innerHeight

      const scrolled = -rect.top
      const totalScroll = sectionHeight - viewportHeight
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll))

      setScrollProgress(progress)

      const vehicleIndex = Math.min(
        vehicles.length - 1,
        Math.floor(progress * vehicles.length)
      )
      setActiveVehicleIndex(vehicleIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const loadedVehicles = Math.min(6, Math.floor(scrollProgress * 7))
  const showCTA = scrollProgress > 0.85

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative bg-deep-steel"
      style={{ minHeight: '280vh' }}
    >
      {/* Section divider top */}
      <div className="absolute top-0 inset-x-0 section-divider" />

      {/* Sticky container */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full py-16">
          {/* Header */}
          <div className="mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-snow-white tracking-tight">
              Уже перевозили
            </h2>
            <p className="mt-3 text-muted-slate">
              Реальные автомобили, доставленные по всей России
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left side - Vehicle cards */}
            <div className="order-2 lg:order-1">
              <div className="space-y-3">
                {vehicles.map((vehicle, index) => (
                  <div
                    key={vehicle.id}
                    className={cn(
                      'transition-all duration-500',
                      Math.abs(index - activeVehicleIndex) > 1 && 'hidden'
                    )}
                  >
                    <VehicleCard
                      vehicle={vehicle}
                      isActive={index === activeVehicleIndex}
                      onOpenDetail={vehicle.images ? () => setSelectedVehicle(vehicle) : undefined}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Carrier visualization */}
            <div className="order-1 lg:order-2">
              <CarrierVisual loadedVehicles={loadedVehicles} />
            </div>
          </div>

          {/* CTA at the end */}
          <div
            className={cn(
              'mt-16 transition-all duration-700',
              showCTA ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
            )}
          >
            <Button
              size="lg"
              className="bg-signal-orange hover:bg-signal-orange/90 text-midnight-navy font-semibold h-14 px-8 rounded-xl glow-orange"
            >
              Рассчитать перевозку
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
        <div className="h-24 w-0.5 bg-graphite/50 rounded-full overflow-hidden">
          <div
            className="w-full bg-signal-orange rounded-full transition-all duration-300"
            style={{ height: `${scrollProgress * 100}%` }}
          />
        </div>
      </div>

      {/* Case detail modal */}
      {selectedVehicle && selectedVehicle.images && (
        <CaseDetailModal
          caseId={selectedVehicle.id}
          brand={selectedVehicle.brand}
          model={selectedVehicle.model}
          from={selectedVehicle.from}
          to={selectedVehicle.to}
          days={selectedVehicle.days}
          images={selectedVehicle.images}
          isOpen={!!selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
        />
      )}
    </section>
  )
}
