'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { getHomeCars } from '@/data/cars'
import type { Car, MediaItem } from '@/data/cars'

const STATUS_STYLE: Record<Car['status'], string> = {
  'В наличии': 'bg-emerald-50 text-emerald-700',
  'Под заказ': 'bg-amber-50 text-amber-700',
  'Продан': 'bg-gray-100 text-gray-400',
}

function CarCard({ car }: { car: Car }) {
  const previewVideo: Extract<MediaItem, { type: 'video' }> | undefined = car.heroImage
    ? undefined
    : car.media.find(
        (item): item is Extract<MediaItem, { type: 'video' }> =>
          item.type === 'video' && Boolean(item.src)
      )

  return (
    <Link
      href={`/cars/${car.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/25 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#16213e]">
        {car.heroImage ? (
          <img
            src={car.heroImage}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            loading="lazy"
          />
        ) : previewVideo ? (
          <video
            src={previewVideo.src}
            poster={previewVideo.poster || undefined}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          /* Fallback when no photo — show brand name on dark gradient */
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 select-none">
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
              {car.brand}
            </span>
            <span className="font-display font-extrabold text-2xl text-white/15 text-center px-4 leading-tight">
              {car.model}
            </span>
            <div className="mt-2 flex items-center gap-1.5 text-white/40 text-xs font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M15 10l4.553-2.069A1 1 0 0121 8.82V18a1 1 0 01-1.447.894L15 17M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
              </svg>
              Смотреть видео
            </div>
          </div>
        )}
        {previewVideo && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            Видео
          </span>
        )}
        {/* Status badge */}
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_STYLE[car.status]}`}>
          {car.status}
        </span>
        {/* Location */}
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/40 text-white backdrop-blur-sm">
          {car.location}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Brand */}
        <p className="text-[10px] font-extrabold text-[#9CA3AF] uppercase tracking-[0.14em] mb-0.5">
          {car.brand}
        </p>
        {/* Model */}
        <h3 className="font-display font-bold text-[1.75rem] sm:text-lg text-[#111827] leading-[1.05] sm:leading-tight mb-4">
          {car.model}
        </h3>

        {/* Mobile: single-column bullets for clean wrapping. Wider screens: 2 columns. */}
        <ul className="grid grid-cols-1 min-[430px]:grid-cols-2 gap-x-4 gap-y-3 mb-5">
          {car.bullets.slice(0, 4).map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-[15px] leading-snug text-[#374151] sm:text-sm">
              <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#F97316] flex-shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {/* Price + arrow */}
        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
          <p className="font-display font-extrabold text-[2rem] leading-none tracking-tight text-[#111827] sm:text-xl">
            {car.price}
          </p>
          <div className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center group-hover:bg-[#F97316] group-hover:border-[#F97316] transition-all duration-200">
            <ArrowRight className="w-4 h-4 text-[#6B7280] group-hover:text-white transition-colors duration-200" />
          </div>
        </div>
      </div>
    </Link>
  )
}

export function CarsForSale() {
  const trackRef = useRef<HTMLDivElement>(null)
  const homeCars = getHomeCars()

  const scroll = (dir: 'prev' | 'next') => {
    trackRef.current?.scrollBy({ left: dir === 'next' ? 316 : -316, behavior: 'smooth' })
  }

  return (
    <section id="cars-for-sale" className="bg-[#F8FAFC] py-20 sm:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-start justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111827] tracking-tight leading-tight">
              Автомобили в наличии
            </h2>
            <p className="mt-2 text-base text-[#6B7280] max-w-md">
              Подбираем и доставляем из любой точки России и из-за рубежа
            </p>
          </div>
          {/* Desktop nav arrows */}
          <div className="hidden sm:flex items-center gap-2 flex-shrink-0 mt-1">
            <button
              onClick={() => scroll('prev')}
              aria-label="Назад"
              className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:border-[#F97316] hover:text-[#F97316] flex items-center justify-center text-[#6B7280] transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('next')}
              aria-label="Вперёд"
              className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:border-[#F97316] hover:text-[#F97316] flex items-center justify-center text-[#6B7280] transition-all duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cards track */}
        <div
          ref={trackRef}
          className="-mx-6 flex gap-4 overflow-x-auto px-6 pb-2 snap-x snap-mandatory scroll-pl-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none' }}
        >
          {homeCars.slice(0, 3).map(car => (
            <div
              key={car.slug}
              className="w-[calc(100vw-3rem)] max-w-full flex-none snap-start lg:w-auto lg:flex-auto lg:contents"
            >
              <CarCard car={car} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <a
            href="#cars-for-sale"
            className="group inline-flex items-center gap-3 h-12 px-8 rounded-xl border-2 border-[#111827] text-[#111827] font-semibold text-sm hover:bg-[#F97316] hover:border-[#F97316] hover:text-white transition-all duration-200"
          >
            Смотреть все автомобили
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
          </a>
        </div>
      </div>
    </section>
  )
}
