import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, MapPin, Phone, CheckCircle } from 'lucide-react'
import { cars, getCarBySlug } from '@/data/cars'
import { MediaCarousel } from '@/components/cars/media-carousel'
import { cn } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return cars.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const car = getCarBySlug(slug)
  if (!car) return {}
  return {
    title: `${car.brand} ${car.model} — АвтоРейс`,
    description: `${car.subtitle}. ${car.bullets.join(', ')}. ${car.price}`,
  }
}

const STATUS_CONFIG = {
  'В наличии': { className: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
  'Под заказ': { className: 'bg-amber-50 text-amber-700 border border-amber-200' },
  'Продан':    { className: 'bg-gray-100 text-gray-500 border border-gray-200' },
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params
  const car = getCarBySlug(slug)
  if (!car) notFound()

  const statusCls = STATUS_CONFIG[car.status].className

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* ── Sticky header ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            {/* Back */}
            <Link
              href="/"
              className="flex items-center gap-2 text-[#6B7280] hover:text-[#F97316] transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              <span className="text-sm font-medium hidden sm:block">Назад</span>
            </Link>
            <div className="h-5 w-px bg-gray-200" />
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#F97316] flex items-center justify-center shadow-sm">
                <span className="font-display font-extrabold text-white text-xs leading-none">АР</span>
              </div>
              <span className="font-display font-bold text-[#111827] hidden sm:block">АвтоРейс</span>
            </Link>
            {/* Right */}
            <div className="ml-auto flex items-center gap-3">
              <a
                href="tel:+79001234567"
                className="hidden md:flex items-center gap-1.5 text-[#6B7280] hover:text-[#111827] text-sm font-medium transition-colors"
              >
                <Phone className="w-4 h-4" />
                +7 900 123-45-67
              </a>
              <a
                href="#contact"
                className="h-9 px-4 bg-[#F97316] hover:bg-[#EA6A00] text-white text-sm font-bold rounded-lg transition-colors flex items-center"
              >
                Заявка
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#9CA3AF] mb-8 flex-wrap">
          <Link href="/" className="hover:text-[#F97316] transition-colors">Главная</Link>
          <span>/</span>
          <Link href="/#cars-for-sale" className="hover:text-[#F97316] transition-colors">Автомобили</Link>
          <span>/</span>
          <span className="text-[#374151] font-medium">{car.brand} {car.model}</span>
        </nav>

        {/* ── Main grid: carousel left, info right ── */}
        <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-12 mb-16">

          {/* Carousel */}
          <div className="min-w-0">
            <MediaCarousel media={car.media} />
          </div>

          {/* Info panel */}
          <div className="flex flex-col">
            {/* Status + location */}
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <span className={cn('inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold', statusCls)}>
                <CheckCircle className="w-3.5 h-3.5" />
                {car.status}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-[#6B7280]">
                <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
                {car.location}
              </span>
            </div>

            {/* Brand + model */}
            <p className="text-xs font-extrabold text-[#9CA3AF] uppercase tracking-[0.16em] mb-1.5">
              {car.brand}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#111827] leading-tight tracking-tight mb-2">
              {car.model}
            </h1>
            <p className="text-[#6B7280] text-base mb-7">{car.subtitle}</p>

            {/* Price */}
            <div className="mb-7">
              <p className="text-[10px] text-[#9CA3AF] font-extrabold uppercase tracking-[0.14em] mb-1.5">Стоимость</p>
              <p className="font-display font-extrabold text-[2.25rem] leading-none text-[#111827]">
                {car.price}
              </p>
            </div>

            {/* Key bullets */}
            <div className="grid grid-cols-2 gap-3 p-5 bg-white rounded-2xl border border-gray-100 mb-7">
              {car.bullets.map((b, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] mt-[5px] flex-shrink-0" />
                  <span className="text-sm text-[#374151] font-medium leading-snug">{b}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col gap-3 mt-auto">
              <a
                href="#contact"
                className="h-14 bg-[#F97316] hover:bg-[#EA6A00] text-white font-bold text-base rounded-xl flex items-center justify-center transition-colors shadow-sm shadow-orange-200"
              >
                Узнать подробнее
              </a>
              <a
                href="tel:+79001234567"
                className="h-12 border-2 border-gray-200 hover:border-[#F97316] text-[#374151] font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                Позвонить: +7 900 123-45-67
              </a>
            </div>
          </div>
        </div>

        {/* ── Full specs ── */}
        <section className="mb-10">
          <h2 className="font-display font-bold text-2xl text-[#111827] mb-5 tracking-tight">
            Характеристики
          </h2>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-50">
              {car.specs.map((spec, i) => (
                <div
                  key={i}
                  className={cn(
                    'flex items-start gap-3 px-6 py-4',
                    i > 0 && i % 2 === 0 && 'sm:border-t sm:divide-y-0 border-gray-50',
                    'border-b border-gray-50 last:border-0'
                  )}
                >
                  <span className="w-2 h-2 rounded-full bg-[#F97316] mt-1.5 flex-shrink-0" />
                  <span className="text-sm text-[#374151] font-medium">{spec}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Description ── */}
        <section className="mb-10">
          <h2 className="font-display font-bold text-2xl text-[#111827] mb-5 tracking-tight">
            Описание
          </h2>
          <div className="bg-white rounded-2xl border border-gray-100 px-6 sm:px-8 py-6 sm:py-8 space-y-4">
            {car.description.map((para, i) => (
              <p key={i} className="text-[#374151] leading-relaxed text-[15px]">{para}</p>
            ))}
          </div>
        </section>

        {/* ── Featured badge ── */}
        {car.featuredBadge && (
          <section className="mb-10">
            <div className="rounded-2xl bg-[#111827] px-8 py-10 sm:py-14 text-center relative overflow-hidden">
              {/* Subtle dot texture */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '24px 24px',
                }}
              />
              <p className="relative text-[#6B7280] text-xs font-bold uppercase tracking-[0.2em] mb-4">
                Особенность комплектации
              </p>
              <p className="relative font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                {car.featuredBadge}
              </p>
              <div className="relative mt-4 w-16 h-0.5 bg-[#F97316] mx-auto rounded-full" />
            </div>
          </section>
        )}

        {/* ── Contact CTA ── */}
        <section id="contact" className="rounded-2xl bg-[#F97316] px-8 py-10 sm:py-14 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3 tracking-tight">
            Хотите забрать этот автомобиль?
          </h2>
          <p className="text-white/80 text-base mb-8 max-w-md mx-auto">
            Оставьте заявку — перезвоним в течение 15 минут и организуем осмотр
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+79001234567"
              className="h-12 px-8 bg-white text-[#F97316] font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              +7 900 123-45-67
            </a>
            <button className="h-12 px-8 bg-white/15 border border-white/30 text-white font-semibold text-sm rounded-xl hover:bg-white/25 transition-colors">
              Оставить заявку
            </button>
          </div>
        </section>

      </main>

      {/* ── Footer spacing ── */}
      <div className="h-16" />
    </div>
  )
}
