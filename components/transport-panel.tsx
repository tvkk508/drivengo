'use client'

import { useState, useEffect, useRef } from 'react'
import { MapPin, Car, Calendar, Phone, Menu, X, User, Building2, Zap, Camera, FileText, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const ORANGE = '#F97316'
const ORANGE_DARK = '#EA6A00'

const navItems = [
  { label: 'География', href: '#geography' },
  { label: 'Процесс', href: '#process' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]

const clientTypes = [
  { id: 'private', label: 'Частный клиент', icon: User },
  { id: 'dealer', label: 'Дилер / Бизнес', icon: Building2 },
]

const options = [
  { id: 'urgent', label: 'Срочная отправка', icon: Zap },
  { id: 'photo', label: 'Фотоотчёт', icon: Camera },
  { id: 'contract', label: 'По договору', icon: FileText },
]

const heroStats = [
  { value: '5 000+', label: 'автомобилей' },
  { value: '89', label: 'регионов' },
  { value: '5 лет', label: 'на рынке' },
]

export function TransportPanel() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [isHeroPassed, setIsHeroPassed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileFormOpen, setIsMobileFormOpen] = useState(false)
  const [activeClient, setActiveClient] = useState('private')
  const [activeOptions, setActiveOptions] = useState<string[]>(['contract'])
  const [formData, setFormData] = useState({ from: '', to: '', car: '', date: '' })

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const ob = new IntersectionObserver(
      ([e]) => setIsHeroPassed(!e.isIntersecting),
      { threshold: 0 }
    )
    ob.observe(el)
    return () => ob.disconnect()
  }, [])

  const update = (f: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => setFormData(p => ({ ...p, [f]: e.target.value }))

  const toggleOption = (id: string) =>
    setActiveOptions(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])

  // ─── Shared form field data ───────────────────────────────────────
  const fields = [
    { key: 'from' as const, icon: MapPin, iconColor: ORANGE, label: 'Откуда', placeholder: 'Город отправления' },
    { key: 'to' as const, icon: MapPin, iconColor: ORANGE, label: 'Куда', placeholder: 'Город назначения' },
    { key: 'car' as const, icon: Car, iconColor: '#6B7280', label: 'Автомобиль', placeholder: 'Марка и модель' },
    { key: 'date' as const, icon: Calendar, iconColor: '#6B7280', label: 'Дата', placeholder: 'Желаемая дата' },
  ]

  return (
    <>
      {/* ════════════════════════════════════════════════════════
          HERO — orange background, Aviasales-style layout
          Always in document flow → no layout shift on scroll
      ════════════════════════════════════════════════════════ */}
      <div
        ref={heroRef}
        className="relative flex flex-col"
        style={{ background: ORANGE, minHeight: '85vh' }}
      >
        {/* Dot texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)`,
            backgroundSize: '28px 28px',
            opacity: 0.5,
          }}
        />

        {/* ── Nav ── */}
        <header className="relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">

              {/* Logo */}
              <a href="#" className="flex items-center gap-2.5 flex-shrink-0">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                  <span className="font-display font-extrabold text-[#F97316] text-xs leading-none">АР</span>
                </div>
                <span className="font-display font-bold text-lg text-white tracking-tight">АвтоРейс</span>
              </a>

              {/* Desktop nav */}
              <nav className="hidden lg:flex items-center gap-7">
                {navItems.map(item => (
                  <a key={item.href} href={item.href}
                    className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Right side */}
              <div className="flex items-center gap-3">
                <a href="tel:+79001234567"
                  className="hidden md:flex items-center gap-1.5 text-white/85 hover:text-white text-sm font-medium transition-colors">
                  <Phone className="w-4 h-4" />
                  +7 900 123-45-67
                </a>
                <a href="#contact"
                  className="hidden sm:flex items-center h-9 px-4 rounded-lg text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/25 transition-all">
                  Заявка
                </a>
                <button onClick={() => setIsMobileMenuOpen(v => !v)}
                  className="lg:hidden p-2 text-white/90 hover:text-white">
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile dropdown menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-black/20 backdrop-blur-sm border-t border-white/10">
              <div className="max-w-7xl mx-auto px-4 py-3">
                <nav className="flex flex-col">
                  {navItems.map(item => (
                    <a key={item.href} href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-white/90 hover:text-white py-3 px-2 text-sm font-medium border-b border-white/10 last:border-0 transition-colors">
                      {item.label}
                    </a>
                  ))}
                  <a href="tel:+79001234567"
                    className="flex items-center gap-2 text-white/90 py-3 px-2 text-sm font-medium">
                    <Phone className="w-4 h-4" />+7 900 123-45-67
                  </a>
                </nav>
              </div>
            </div>
          )}
        </header>

        {/* ── Hero body ── */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-6 pb-16">
          <div className="w-full max-w-3xl mx-auto text-center">

            {/* Headline */}
            <h1 className="font-display font-extrabold text-white leading-[1.1] tracking-tight mb-3"
              style={{ fontSize: 'clamp(1.875rem, 5vw, 3rem)' }}>
              Перевозка автомобилей автовозом
            </h1>
            <p className="text-white/75 text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Договор, страхование и контроль на каждом этапе. По всей России.
            </p>

            {/* Client type tabs */}
            <div className="flex items-center justify-center gap-2 mb-5">
              {clientTypes.map(type => {
                const Icon = type.icon
                const active = activeClient === type.id
                return (
                  <button key={type.id} onClick={() => setActiveClient(type.id)}
                    className={cn(
                      'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 select-none',
                      active
                        ? 'bg-white text-[#F97316] shadow-md'
                        : 'bg-white/15 text-white hover:bg-white/25 border border-white/20'
                    )}>
                    <Icon className="w-4 h-4" />
                    {type.label}
                  </button>
                )
              })}
            </div>

            {/* ══ DESKTOP: Aviasales-style unified search panel ══ */}
            <div className="hidden lg:block bg-white rounded-2xl shadow-2xl overflow-hidden mb-4">
              <div className="flex items-stretch divide-x divide-gray-100">
                {fields.map(({ key, icon: Icon, iconColor, label, placeholder }) => (
                  <div key={key} className="flex-1 flex items-center gap-3 px-5 py-4 min-w-0 group hover:bg-gray-50/60 transition-colors">
                    <Icon className="w-5 h-5 flex-shrink-0" style={{ color: iconColor }} />
                    <div className="flex-1 min-w-0 text-left">
                      <label className="text-[10px] text-[#6B7280] block font-bold uppercase tracking-widest mb-0.5">
                        {label}
                      </label>
                      <input
                        type="text"
                        placeholder={placeholder}
                        value={formData[key]}
                        onChange={update(key)}
                        className="w-full text-[#111827] text-sm font-medium placeholder:text-[#9CA3AF] focus:outline-none bg-transparent"
                      />
                    </div>
                  </div>
                ))}
                {/* CTA */}
                <button
                  className="flex-shrink-0 px-7 text-white font-bold text-sm transition-colors whitespace-nowrap rounded-lg"
                  style={{ background: 'var(--route-blue)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#0EA5E9')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'var(--route-blue)')}
                >
                  Рассчитать
                </button>
              </div>
            </div>

            {/* Options checkboxes — desktop */}
            <div className="hidden lg:flex items-center justify-center gap-6 mb-2">
              {options.map(option => {
                const Icon = option.icon
                const active = activeOptions.includes(option.id)
                return (
                  <button key={option.id} onClick={() => toggleOption(option.id)}
                    className={cn(
                      'inline-flex items-center gap-2 text-sm font-medium transition-colors select-none',
                      active ? 'text-white' : 'text-white/50 hover:text-white/80'
                    )}>
                    <span className={cn(
                      'w-4 h-4 rounded flex items-center justify-center border-2 transition-all',
                      active ? 'bg-white border-white' : 'border-white/40'
                    )}>
                      {active && <span className="w-2 h-2 rounded-sm" style={{ background: ORANGE }} />}
                    </span>
                    <Icon className="w-3.5 h-3.5" />
                    {option.label}
                  </button>
                )
              })}
            </div>

            {/* ══ MOBILE: collapsed entry → expanded form ══ */}
            <div className="lg:hidden">
              {!isMobileFormOpen ? (
                <button
                  onClick={() => setIsMobileFormOpen(true)}
                  className="w-full bg-white rounded-2xl shadow-xl p-4 flex items-center gap-4 text-left"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(249,115,22,0.1)' }}>
                    <MapPin className="w-5 h-5" style={{ color: ORANGE }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#111827] font-semibold text-sm">
                      {formData.from && formData.to
                        ? `${formData.from} → ${formData.to}`
                        : 'Откуда везём?'}
                    </p>
                    <p className="text-[#6B7280] text-xs mt-0.5">Укажите маршрут и авто</p>
                  </div>
                  <ChevronDown className="w-5 h-5 text-[#6B7280] flex-shrink-0" />
                </button>
              ) : (
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden text-left">
                  <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
                    <p className="text-[#111827] font-semibold">Оформить заявку</p>
                    <button onClick={() => setIsMobileFormOpen(false)}
                      className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                      <ChevronUp className="w-4 h-4 text-[#6B7280]" />
                    </button>
                  </div>
                  <div className="p-4 space-y-2">
                    {fields.map(({ key, icon: Icon, iconColor, label, placeholder }) => (
                      <div key={key} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
                        <Icon className="w-5 h-5 flex-shrink-0" style={{ color: iconColor }} />
                        <div className="flex-1 min-w-0">
                          <label className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest block mb-0.5">
                            {label}
                          </label>
                          <input type="text" placeholder={placeholder} value={formData[key]} onChange={update(key)}
                            className="w-full text-[#111827] text-sm font-medium placeholder:text-[#9CA3AF] focus:outline-none bg-transparent" />
                        </div>
                      </div>
                    ))}
                    {/* Mobile options */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {options.map(option => {
                        const Icon = option.icon
                        const active = activeOptions.includes(option.id)
                        return (
                          <button key={option.id} onClick={() => toggleOption(option.id)}
                            className={cn(
                              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                              active
                                ? 'border-[#F97316] text-[#F97316] bg-orange-50'
                                : 'border-gray-200 text-[#6B7280] bg-white'
                            )}>
                            <Icon className="w-3.5 h-3.5" />
                            {option.label}
                          </button>
                        )
                      })}
                    </div>
                    <button
                      className="w-full h-12 text-white font-bold rounded-xl text-base transition-colors"
                      style={{ background: ORANGE }}
                      onMouseEnter={e => (e.currentTarget.style.background = ORANGE_DARK)}
                      onMouseLeave={e => (e.currentTarget.style.background = ORANGE)}
                      onClick={() => setIsMobileFormOpen(false)}
                    >
                      Рассчитать стоимость
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-16">
            {heroStats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="text-white/65 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════
          COMPACT STICKY BAR — white, Aviasales-style
          Slides in from top when hero fully scrolled past.
          Zero layout impact — not in document flow.
      ════════════════════════════════════════════════════════ */}
      <div
        className={cn(
          'fixed top-2 sm:top-3 inset-x-0 mx-2 sm:mx-4 z-50 bg-white border border-gray-200 shadow-md rounded-xl sm:rounded-2xl overflow-hidden',
          'transition-transform duration-300 ease-out',
          isHeroPassed ? 'translate-y-0' : '-translate-y-full'
        )}
        aria-hidden={!isHeroPassed}
      >
        {/* Row 1: Nav */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <a href="#" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shadow-sm"
                style={{ background: ORANGE }}>
                <span className="font-display font-extrabold text-white text-xs leading-none">АР</span>
              </div>
              <span className="font-display font-bold text-base text-[#111827] hidden sm:block">АвтоРейс</span>
            </a>

            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map(item => (
                <a key={item.href} href={item.href}
                  className="text-[#6B7280] hover:text-[#111827] text-sm font-medium transition-colors">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a href="tel:+79001234567"
                className="hidden md:flex items-center gap-1.5 text-[#6B7280] hover:text-[#111827] text-sm font-medium transition-colors">
                <Phone className="w-4 h-4" />
                +7 900 123-45-67
              </a>
              <a href="#contact"
                className="h-9 px-4 rounded-lg text-sm font-bold text-white transition-colors flex items-center"
                style={{ background: ORANGE }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = ORANGE_DARK)}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = ORANGE)}
              >
                Заявка
              </a>
            </div>
          </div>
        </div>

        {/* Row 2: Compact search form — desktop only */}
        <div className="hidden lg:block border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-stretch divide-x divide-gray-100">
              {fields.map(({ key, icon: Icon, iconColor, placeholder }) => (
                <div key={key} className="flex-1 flex items-center gap-2 px-4 py-2.5 min-w-0 hover:bg-gray-50/60 transition-colors">
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: iconColor }} />
                  <input
                    type="text"
                    placeholder={placeholder}
                    value={formData[key]}
                    onChange={update(key)}
                    className="w-full text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none bg-transparent"
                  />
                </div>
              ))}
              <button
                className="flex-shrink-0 px-7 text-white font-bold text-sm transition-colors whitespace-nowrap rounded-xl"
                style={{ background: ORANGE }}
                onMouseEnter={e => (e.currentTarget.style.background = ORANGE_DARK)}
                onMouseLeave={e => (e.currentTarget.style.background = ORANGE)}
              >
                Рассчитать
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
