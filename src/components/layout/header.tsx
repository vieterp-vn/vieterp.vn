'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Menu, X } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from './language-switcher'

const navLinks = [
  { href: '#gioi-thieu', key: 'about' },
  { href: '#du-an', key: 'projects' },
  { href: '#lien-he', key: 'contact' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const t = useTranslations('nav')

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-navy-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/images/logo-icon.png"
              alt="VietERP"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
            <span className="font-bold text-xl text-navy-700">VietERP</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-navy-700 transition-colors"
              >
                {t(link.key)}
              </a>
            ))}
            <LanguageSwitcher />
            <a
              href="#lien-he"
              className="bg-navy-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-ocean-500 transition-colors"
            >
              {t('contact')}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <LanguageSwitcher />
            <button
              className="p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div
          className={cn(
            'md:hidden overflow-hidden transition-all duration-300',
            isOpen ? 'max-h-64 pb-4' : 'max-h-0'
          )}
        >
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-navy-700"
                onClick={() => setIsOpen(false)}
              >
                {t(link.key)}
              </a>
            ))}
            <a
              href="#lien-he"
              className="bg-navy-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium text-center"
              onClick={() => setIsOpen(false)}
            >
              {t('contact')}
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
