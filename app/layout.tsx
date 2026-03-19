import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Перевозка автомобилей автовозом по России | АвтоРейс',
  description: 'Надёжная перевозка автомобилей автовозом по всей России. Работаем с частными клиентами, дилерами и компаниями. Договор, фотоотчёт, контроль на каждом этапе.',
  keywords: ['перевозка автомобилей', 'автовоз', 'доставка авто', 'перевозка машин', 'транспортировка автомобилей', 'по России'],
  authors: [{ name: 'АвтоРейс' }],
  creator: 'АвтоРейс',
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    title: 'Перевозка автомобилей автовозом по России | АвтоРейс',
    description: 'Надёжная перевозка автомобилей автовозом по всей России. Работаем с частными клиентами, дилерами и компаниями.',
    siteName: 'АвтоРейс',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Перевозка автомобилей автовозом по России | АвтоРейс',
    description: 'Надёжная перевозка автомобилей автовозом по всей России.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0B1220',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased bg-midnight-navy text-snow-white min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
