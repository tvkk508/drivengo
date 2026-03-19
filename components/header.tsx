'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'География', href: '#geography' },
  { label: 'Процесс', href: '#process' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-midnight-navy/90 backdrop-blur-xl border-b border-white/[0.04]'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-signal-orange flex items-center justify-center">
              <span className="font-display font-bold text-midnight-navy text-sm">АР</span>
            </div>
            <span className="font-display font-semibold text-lg text-snow-white hidden sm:block">
              АвтоРейс
            </span>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted-slate hover:text-snow-white transition-colors duration-200 text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA buttons */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+79001234567"
              className="hidden md:flex items-center gap-2 text-muted-slate hover:text-snow-white transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>+7 900 123-45-67</span>
            </a>
            <Button
              size="sm"
              className="hidden sm:flex bg-signal-orange hover:bg-signal-orange/90 text-midnight-navy font-medium h-9 px-4 rounded-lg"
              asChild
            >
              <a href="#contact">Заявка</a>
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-muted-slate hover:text-snow-white"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-deep-steel/95 backdrop-blur-xl border-t border-white/[0.04]">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-muted-slate hover:text-snow-white py-3 px-4 rounded-lg hover:bg-graphite/30 transition-colors text-sm"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 pt-6 border-t border-white/[0.04] space-y-3">
              <a
                href="tel:+79001234567"
                className="flex items-center gap-2 text-muted-slate py-2 px-4 text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>+7 900 123-45-67</span>
              </a>
              <Button className="w-full bg-signal-orange hover:bg-signal-orange/90 text-midnight-navy font-medium h-11 rounded-lg">
                Оставить заявку
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
