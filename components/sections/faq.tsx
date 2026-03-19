'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FAQItem {
  id: number
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: 'Как рассчитывается стоимость перевозки?',
    answer: 'Стоимость зависит от расстояния маршрута, типа и габаритов автомобиля, срочности доставки. Оставьте заявку, и мы рассчитаем точную стоимость в течение 15 минут.',
  },
  {
    id: 2,
    question: 'Какие документы нужны для перевозки?',
    answer: 'ПТС или его копия, свидетельство о регистрации (СТС), паспорт владельца или доверенность на передачу автомобиля.',
  },
  {
    id: 3,
    question: 'Как происходит страхование груза?',
    answer: 'Все автомобили застрахованы на период перевозки. В случае повреждения вы получите полную компенсацию. Перед погрузкой делаем детальный фотоотчёт.',
  },
  {
    id: 4,
    question: 'Сколько времени занимает доставка?',
    answer: 'Сроки зависят от маршрута. Москва — Краснодар: 2-3 дня. Москва — Владивосток: 12-15 дней. Точные сроки сообщим при расчёте.',
  },
  {
    id: 5,
    question: 'Можно ли отследить автомобиль в пути?',
    answer: 'Да, мы предоставляем информацию о местонахождении по запросу. Отправляем фотоотчёты на ключевых этапах маршрута.',
  },
  {
    id: 6,
    question: 'Работаете ли вы с юридическими лицами?',
    answer: 'Да, работаем с автосалонами, дилерами и компаниями. Предоставляем полный пакет закрывающих документов.',
  },
]

function FAQAccordionItem({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-white/[0.04] last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span
          className={cn(
            'font-medium pr-6 transition-colors text-sm',
            isOpen ? 'text-snow-white' : 'text-cool-silver group-hover:text-snow-white'
          )}
        >
          {item.question}
        </span>
        <ChevronDown
          className={cn(
            'w-4 h-4 shrink-0 transition-all duration-300',
            isOpen ? 'rotate-180 text-signal-orange' : 'text-muted-slate'
          )}
        />
      </button>
      <div
        className={cn(
          'overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-48 pb-5' : 'max-h-0'
        )}
      >
        <p className="text-muted-slate text-sm leading-relaxed pr-12">
          {item.answer}
        </p>
      </div>
    </div>
  )
}

export function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1)

  const handleToggle = (id: number) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section id="faq" className="relative py-32 sm:py-40 bg-deep-steel">
      {/* Section divider top */}
      <div className="absolute top-0 inset-x-0 section-divider" />

      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-snow-white tracking-tight">
            Частые вопросы
          </h2>
          <p className="mt-3 text-muted-slate">
            Ответы на популярные вопросы о перевозке
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="rounded-2xl bg-midnight-navy/50 border border-white/[0.04] p-1">
          <div className="px-5">
            {faqItems.map((item) => (
              <FAQAccordionItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>

        {/* Contact prompt */}
        <div className="mt-10 text-center">
          <p className="text-muted-slate text-sm">
            Не нашли ответ?{' '}
            <a href="#contact" className="text-signal-orange hover:underline underline-offset-4">
              Напишите нам
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
