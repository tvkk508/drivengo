'use client'

import { useState } from 'react'
import { MapPin, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CaseItem {
  id: number
  brand: string
  model: string
  from: string
  to: string
  days: number
  type: string
}

const cases: CaseItem[] = [
  { id: 1, brand: 'BMW', model: 'X5 xDrive40i', from: 'Москва', to: 'Краснодар', days: 2, type: 'Частный клиент' },
  { id: 2, brand: 'Mercedes-Benz', model: 'GLE 450', from: 'СПб', to: 'Сочи', days: 4, type: 'Дилер' },
  { id: 3, brand: 'Audi', model: 'Q8 55 TFSI', from: 'Казань', to: 'Владивосток', days: 12, type: 'Корпоративный' },
  { id: 4, brand: 'Toyota', model: 'Land Cruiser 300', from: 'Москва', to: 'Екатеринбург', days: 3, type: 'Частный клиент' },
  { id: 5, brand: 'Lexus', model: 'LX 600', from: 'Краснодар', to: 'Москва', days: 2, type: 'Дилер' },
  { id: 6, brand: 'Porsche', model: 'Cayenne S', from: 'Москва', to: 'Новосибирск', days: 5, type: 'Частный клиент' },
]

function CaseCard({ caseItem }: { caseItem: CaseItem }) {
  return (
    <div className="group p-5 rounded-xl bg-deep-steel/60 border border-white/[0.04] hover:border-white/[0.08] transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-display font-semibold text-lg text-snow-white group-hover:text-signal-orange transition-colors">
            {caseItem.brand}
          </h4>
          <p className="text-muted-slate text-sm">{caseItem.model}</p>
        </div>
        <span className="text-xs text-muted-slate px-2 py-1 rounded bg-graphite/50">
          {caseItem.type}
        </span>
      </div>

      {/* Route */}
      <div className="flex items-center gap-2 text-sm">
        <MapPin className="w-3.5 h-3.5 text-signal-orange shrink-0" />
        <span className="text-cool-silver">{caseItem.from}</span>
        <ArrowRight className="w-3 h-3 text-muted-slate shrink-0" />
        <span className="text-cool-silver">{caseItem.to}</span>
        <span className="text-muted-slate ml-auto text-xs">
          {caseItem.days} {caseItem.days < 5 ? 'дня' : 'дней'}
        </span>
      </div>
    </div>
  )
}

export function Cases() {
  const [currentPage, setCurrentPage] = useState(0)
  const casesPerPage = 6
  const totalPages = Math.ceil(cases.length / casesPerPage)
  const displayedCases = cases.slice(currentPage * casesPerPage, (currentPage + 1) * casesPerPage)

  return (
    <section id="cases" className="relative py-32 sm:py-40 bg-deep-steel">
      {/* Section divider top */}
      <div className="absolute top-0 inset-x-0 section-divider" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-snow-white tracking-tight">
              Реальные кейсы
            </h2>
            <p className="mt-3 text-muted-slate">
              Примеры завершённых перевозок
            </p>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                className={cn(
                  'w-9 h-9 rounded-lg flex items-center justify-center border transition-all',
                  currentPage === 0
                    ? 'border-white/[0.04] text-muted-slate/50 cursor-not-allowed'
                    : 'border-white/[0.08] text-muted-slate hover:text-snow-white hover:border-white/[0.12]'
                )}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm text-muted-slate tabular-nums min-w-[3rem] text-center">
                {currentPage + 1} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                className={cn(
                  'w-9 h-9 rounded-lg flex items-center justify-center border transition-all',
                  currentPage === totalPages - 1
                    ? 'border-white/[0.04] text-muted-slate/50 cursor-not-allowed'
                    : 'border-white/[0.08] text-muted-slate hover:text-snow-white hover:border-white/[0.12]'
                )}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Cases grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedCases.map((caseItem) => (
            <CaseCard key={caseItem.id} caseItem={caseItem} />
          ))}
        </div>

        {/* Summary stats */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-16 pt-12 border-t border-white/[0.04]">
          <div className="text-center">
            <div className="font-display font-bold text-2xl text-snow-white">5 000+</div>
            <div className="text-sm text-muted-slate mt-1">Перевезено</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-2xl text-snow-white">89</div>
            <div className="text-sm text-muted-slate mt-1">Регионов</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-2xl text-delivery-green">99%</div>
            <div className="text-sm text-muted-slate mt-1">В срок</div>
          </div>
        </div>
      </div>
    </section>
  )
}
