'use client'

import { Star } from 'lucide-react'

interface Review {
  id: number
  name: string
  car: string
  route: string
  text: string
}

const reviews: Review[] = [
  {
    id: 1,
    name: 'Александр М.',
    car: 'BMW X5',
    route: 'Москва — Краснодар',
    text: 'Перевозили X5 в Краснодар. Всё чётко: договор, фотоотчёт на каждом этапе, доставили в срок. Рекомендую.',
  },
  {
    id: 2,
    name: 'Ирина К.',
    car: 'Mercedes GLE',
    route: 'СПб — Сочи',
    text: 'Очень переживала за перевозку, но ребята всё сделали профессионально. Постоянно были на связи.',
  },
  {
    id: 3,
    name: 'Дмитрий С.',
    car: 'Porsche Cayenne',
    route: 'Москва — Казань',
    text: 'Заказывал уже третий раз. Всегда всё на высшем уровне. Цены адекватные, качество отличное.',
  },
  {
    id: 4,
    name: 'ООО «АвтоДилер»',
    car: 'Партия 5 авто',
    route: 'Москва — Екатеринбург',
    text: 'Работаем с компанией уже год. Регулярные перевозки для автосалона. Надёжные партнёры.',
  },
]

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="p-6 rounded-xl bg-midnight-navy/50 border border-white/[0.04]">
      <p className="text-cool-silver leading-relaxed text-sm">
        {review.text}
      </p>

      <div className="mt-5 pt-5 border-t border-white/[0.04] flex items-center justify-between">
        <div>
          <div className="font-medium text-snow-white text-sm">{review.name}</div>
          <div className="text-muted-slate text-xs mt-0.5">{review.car}</div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-3 h-3 text-signal-orange fill-signal-orange" />
            ))}
          </div>
          <div className="text-muted-slate text-xs mt-0.5">{review.route}</div>
        </div>
      </div>
    </div>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="relative py-32 sm:py-40 bg-midnight-navy">
      {/* Section divider top */}
      <div className="absolute top-0 inset-x-0 section-divider" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-snow-white tracking-tight">
            Отзывы клиентов
          </h2>
          <p className="mt-3 text-muted-slate">
            Что говорят те, кто уже воспользовался услугами
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Trust summary */}
        <div className="mt-12 flex items-center justify-center gap-2 text-muted-slate text-sm">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 text-signal-orange fill-signal-orange" />
            ))}
          </div>
          <span className="ml-1">
            <span className="text-snow-white font-medium">4.9</span> на основе{' '}
            <span className="text-snow-white font-medium">500+</span> отзывов
          </span>
        </div>
      </div>
    </section>
  )
}
