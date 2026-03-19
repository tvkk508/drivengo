export type MediaItem =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; poster: string; alt: string }

export interface Car {
  slug: string
  brand: string
  model: string
  subtitle: string
  price: string
  status: 'В наличии' | 'Под заказ' | 'Продан'
  location: string
  bullets: string[]
  specs: string[]
  description: string[]
  featuredBadge?: string
  heroImage: string
  media: MediaItem[]
  showOnHome: boolean
  isFeatured?: boolean
}

export const cars: Car[] = [
  {
    slug: 'toyota-land-cruiser-300',
    brand: 'Toyota',
    model: 'Land Cruiser 300',
    subtitle: 'В наличии в Москве',
    price: 'По запросу',
    status: 'В наличии',
    location: 'Москва',
    bullets: [
      '2024 г.в',
      '25 000 км',
      '1 собственник',
      '3.3 дизель, 299 л.с.',
    ],
    specs: [
      '2024 г.в',
      '25 000 км',
      '1 собственник',
      '3.3 дизель, 299 л.с.',
      'Заводской окрас',
      'Куплен у официального дилера',
      'Оклеены зоны риска',
      'Постановка на учет в подарок',
    ],
    description: [
      'Отличное состояние кузова и салона.',
      'Технически полностью исправен и готов к эксплуатации. Любые диагностики приветствуются.',
      'Максимальная комплектация.',
    ],
    featuredBadge: 'Максимальная комплектация',
    heroImage: '/cars/land-cruiser-300/main.webp',
    media: [
      {
        type: 'image',
        src: '/cars/land-cruiser-300/main.webp',
        alt: 'Toyota Land Cruiser 300 - главное фото',
      },
      {
        type: 'image',
        src: '/cars/land-cruiser-300/main.webp',
        alt: 'Toyota Land Cruiser 300 - дополнительное фото',
      },
      {
        type: 'video',
        src: '/cars/land-cruiser-300/video.mov',
        poster: '/cars/land-cruiser-300/main.webp',
        alt: 'Toyota Land Cruiser 300 - видеообзор',
      },
    ],
    showOnHome: true,
    isFeatured: true,
  },
  {
    slug: 'jaguar-f-pace-svr',
    brand: 'Jaguar',
    model: 'F-Pace SVR',
    subtitle: 'В наличии в Москве',
    price: 'По запросу',
    status: 'В наличии',
    location: 'Москва',
    bullets: [
      '2021 г.в',
      '62 000 км',
      '1 владелец',
      '5.0 л, 550 л.с., бензин',
    ],
    specs: [
      '2021 г.в',
      '1 владелец',
      '62 000 км родного пробега',
      'Покупался новым у официального дилера',
      'Без ДТП',
      '5.0 л / 550 л.с. / бензин',
      'Весь в пленке',
      'Обслуживание только у официального дилера',
      'Максимальная комплектация',
      'Собиралась на заказ',
      'Индивидуальный цвет: Deep Desire Red',
      'Проекция',
      'Панорама',
      'Камеры 360',
      'Контурная подсветка',
      'Webasto',
      'Ковши',
      'Дистроник',
      'И многое другое',
    ],
    description: [
      'Максимальная комплектация, автомобиль собирался на заказ.',
      'Индивидуальный цвет кузова Deep Desire Red, богатое оснащение и обслуживание только у официального дилера.',
      'Полностью готов к любым проверкам и дальнейшей эксплуатации.',
    ],
    featuredBadge: 'Максимальная комплектация',
    heroImage: '/cars/jaguar-f-pace-svr/main.png',
    media: [
      {
        type: 'image',
        src: '/cars/jaguar-f-pace-svr/main.png',
        alt: 'Jaguar F-Pace SVR - главное фото',
      },
      {
        type: 'image',
        src: '/cars/jaguar-f-pace-svr/main.png',
        alt: 'Jaguar F-Pace SVR - дополнительное фото',
      },
      {
        type: 'video',
        src: '/cars/jaguar-f-pace-svr/video.mov',
        poster: '/cars/jaguar-f-pace-svr/main.png',
        alt: 'Jaguar F-Pace SVR - видеообзор',
      },
    ],
    showOnHome: true,
    isFeatured: true,
  },
  {
    slug: 'lamborghini-huracan-evo',
    brand: 'Lamborghini',
    model: 'Huracan EVO',
    subtitle: 'В наличии в Москве',
    price: 'По запросу',
    status: 'В наличии',
    location: 'Москва',
    bullets: [
      '2022 г.в',
      '17 000 км',
      'Первый владелец в РФ',
      '5.2 V10, 640 л.с.',
    ],
    specs: [
      '2022 г.в',
      '17 000 км',
      '5.2 V10 / 640 л.с. / бензин',
      'Автомобиль в состоянии нового',
      'Заводской окрас',
      'Полностью оклеен полиуретановой пленкой',
      'В РФ на учете не стоял',
      'Вы будете первым собственником',
      'Постановка на учет в подарок',
    ],
    description: [
      'Эксклюзивный Lamborghini Huracan EVO в состоянии нового автомобиля.',
      'Заводской окрас, кузов полностью затянут полиуретановой пленкой.',
      'Автомобиль в РФ на учете не стоял, вы будете первым собственником. Любые диагностики приветствуются.',
    ],
    featuredBadge: 'Эксклюзив',
    heroImage: '',
    media: [
      {
        type: 'video',
        src: '/cars/lamborghini-huracan-evo/video.mp4',
        poster: '',
        alt: 'Lamborghini Huracan EVO - видеообзор',
      },
    ],
    showOnHome: true,
    isFeatured: true,
  },
]

export function getCarBySlug(slug: string): Car | undefined {
  return cars.find(car => car.slug === slug)
}

export function getHomeCars(): Car[] {
  return cars.filter(car => car.showOnHome)
}
