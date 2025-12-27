'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'

const stats = [
  { value: '50+', key: 'projects' },
  { value: '10+', key: 'experience' },
  { value: '5+', key: 'countries' }, // VN, SG, AU, ID, DE
]

export function HeroSection() {
  const t = useTranslations('hero')

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-ocean-50 text-ocean-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-ocean-500 rounded-full" />
              {t('badge')}
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 leading-tight">
              {t('title')}{' '}
              <span className="text-ocean-500">{t('titleHighlight')}</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-gray-600 mt-6 max-w-xl leading-relaxed">
              {t('subtitle')}
            </p>

            {/* Philosophy tagline */}
            <p className="text-sm text-ocean-600 font-medium mt-4 italic">
              {t('philosophy')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a
                href="#lien-he"
                className="inline-flex items-center justify-center gap-2 bg-navy-700 text-white px-6 py-3.5 rounded-lg font-medium hover:bg-ocean-500 transition-colors"
              >
                {t('cta')}
                <ArrowRight size={18} />
              </a>
              <a
                href="#du-an"
                className="inline-flex items-center justify-center gap-2 border-2 border-navy-700 text-navy-700 px-6 py-3.5 rounded-lg font-medium hover:bg-navy-50 transition-colors"
              >
                {t('ctaSecondary')}
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-gray-200">
              {stats.map((stat) => (
                <div key={stat.key}>
                  <div className="text-3xl font-bold text-navy-900">{stat.value}</div>
                  <div className="text-sm text-gray-500">{t(`stats.${stat.key}`)}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            {/* Main Visual Placeholder */}
            <div className="relative bg-gradient-to-br from-ocean-50 to-sky/30 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <div className="text-center text-gray-400">
                <div className="text-6xl mb-2">📊</div>
                <p className="text-sm">Dashboard Preview</p>
              </div>

              {/* Floating Card - Top Right: Clarity */}
              <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-ocean-50 rounded-lg flex items-center justify-center">
                    <span className="text-ocean-600">✓</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-navy-900">Rõ ràng</div>
                    <div className="text-xs text-gray-500">Clarity first</div>
                  </div>
                </div>
              </div>

              {/* Floating Card - Bottom Left: Efficiency */}
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <span className="text-green-600">📈</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-navy-900">Hiệu quả</div>
                    <div className="text-xs text-gray-500">Real results</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
