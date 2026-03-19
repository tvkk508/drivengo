'use client'

import { Phone, Mail, MessageCircle } from 'lucide-react'

const navLinks = [
  { label: 'География', href: '#geography' },
  { label: 'Процесс', href: '#process' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Контакты', href: '#contact' },
]

const routes = [
  'Москва — Краснодар',
  'Москва — Санкт-Петербург',
  'Москва — Владивосток',
  'Москва — Новосибирск',
]

export function Footer() {
  return (
    <footer className="bg-deep-steel border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-signal-orange flex items-center justify-center">
                <span className="font-display font-bold text-midnight-navy text-sm">АР</span>
              </div>
              <span className="font-display font-semibold text-lg text-snow-white">
                АвтоРейс
              </span>
            </a>
            <p className="text-muted-slate text-sm leading-relaxed">
              Перевозка автомобилей автовозом по всей России с 2019 года.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs text-muted-slate uppercase tracking-wider mb-4">Навигация</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-slate hover:text-cool-silver transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Routes */}
          <div>
            <h4 className="text-xs text-muted-slate uppercase tracking-wider mb-4">Маршруты</h4>
            <ul className="space-y-2">
              {routes.map((route) => (
                <li key={route}>
                  <a
                    href="#contact"
                    className="text-muted-slate hover:text-cool-silver transition-colors text-sm"
                  >
                    {route}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-xs text-muted-slate uppercase tracking-wider mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+79001234567"
                  className="flex items-center gap-2 text-muted-slate hover:text-cool-silver transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-signal-orange" />
                  <span>+7 900 123-45-67</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@avtoreis.ru"
                  className="flex items-center gap-2 text-muted-slate hover:text-cool-silver transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 text-route-blue" />
                  <span>info@avtoreis.ru</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/79001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-slate hover:text-cool-silver transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4 text-delivery-green" />
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-slate text-xs">
            2024 АвтоРейс. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-slate hover:text-cool-silver transition-colors text-xs">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-muted-slate hover:text-cool-silver transition-colors text-xs">
              Договор оферты
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
