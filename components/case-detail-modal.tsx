'use client'

import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, MapPin, ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CaseDetailProps {
  caseId: number
  brand: string
  model: string
  from: string
  to: string
  days: number
  images: string[]
  isOpen: boolean
  onClose: () => void
}

export function CaseDetailModal({
  caseId,
  brand,
  model,
  from,
  to,
  days,
  images,
  isOpen,
  onClose,
}: CaseDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const currentImage = images[currentImageIndex]

  if (!isOpen) return null

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-midnight-navy/60 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal container */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
          {/* Modal panel */}
          <div
            className="relative w-full max-w-4xl bg-deep-steel border border-white/[0.08] rounded-2xl shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-lg bg-graphite/40 border border-white/[0.08] flex items-center justify-center text-muted-slate hover:text-snow-white hover:bg-graphite/60 transition-all duration-200"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
              {/* Image section - 2 columns on large screens */}
              <div className="lg:col-span-2 relative bg-midnight-navy/40">
                {/* Main image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-midnight-navy/60">
                  <img
                    src={currentImage}
                    alt={`${brand} ${model}`}
                    className="w-full h-full object-cover"
                  />

                  {/* Image counter */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-midnight-navy/80 border border-white/[0.12] text-xs text-cool-silver">
                    {currentImageIndex + 1} / {images.length}
                  </div>

                  {/* Navigation arrows - only show if multiple images */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-midnight-navy/80 border border-white/[0.12] flex items-center justify-center text-cool-silver hover:text-snow-white hover:border-white/[0.2] transition-all duration-200"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleNextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-midnight-navy/80 border border-white/[0.12] flex items-center justify-center text-cool-silver hover:text-snow-white hover:border-white/[0.2] transition-all duration-200"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail strip */}
                {images.length > 1 && (
                  <div className="bg-deep-steel border-t border-white/[0.08] p-4 flex gap-2 overflow-x-auto">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={cn(
                          'flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200',
                          idx === currentImageIndex
                            ? 'border-signal-orange ring-1 ring-signal-orange/30'
                            : 'border-white/[0.08] hover:border-white/[0.12]'
                        )}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Info section - 1 column */}
              <div className="p-8 lg:border-l border-white/[0.08] flex flex-col justify-between">
                {/* Vehicle info */}
                <div>
                  {/* Brand and model */}
                  <div className="mb-8">
                    <h2 className="font-display font-bold text-sm tracking-wider text-muted-slate mb-1">
                      {brand}
                    </h2>
                    <h1 className="font-display font-bold text-2xl sm:text-3xl text-snow-white leading-tight">
                      {model}
                    </h1>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-white/[0.04] mb-8" />

                  {/* Route section */}
                  <div className="mb-8">
                    <p className="text-xs text-muted-slate uppercase tracking-wider mb-3">Маршрут</p>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-cool-silver font-medium">{from}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-signal-orange" />
                      <span className="text-cool-silver font-medium">{to}</span>
                    </div>
                  </div>

                  {/* Delivery time */}
                  <div className="mb-8">
                    <p className="text-xs text-muted-slate uppercase tracking-wider mb-3">Время доставки</p>
                    <p className="text-sm text-cool-silver font-medium">
                      {days} {days < 5 ? 'дня' : 'дней'}
                    </p>
                  </div>

                  {/* Status badge */}
                  <div className="mb-8">
                    <p className="text-xs text-muted-slate uppercase tracking-wider mb-3">Статус</p>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-delivery-green/10 border border-delivery-green/30">
                      <Check className="w-3.5 h-3.5 text-delivery-green" />
                      <span className="text-sm font-medium text-delivery-green">Доставлен</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-white/[0.04] mb-8" />

                  {/* Trust badges */}
                  <div>
                    <p className="text-xs text-muted-slate uppercase tracking-wider mb-4">Подтверждения</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-cool-silver">
                        <Check className="w-3.5 h-3.5 text-delivery-green" />
                        <span>Фотоотчёт</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-cool-silver">
                        <Check className="w-3.5 h-3.5 text-delivery-green" />
                        <span>По договору</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-cool-silver">
                        <Check className="w-3.5 h-3.5 text-delivery-green" />
                        <span>Без замечаний</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <button className="mt-8 w-full px-4 py-3 rounded-lg bg-signal-orange text-midnight-navy font-medium text-sm transition-all duration-200 hover:bg-signal-orange/90 active:scale-95">
                  Начать доставку
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
