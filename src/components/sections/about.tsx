'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, Eye, Target, Zap, Heart, Shield } from 'lucide-react'
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from '@/components/layout'

const featureKeys = ['team', 'method', 'support', 'security'] as const

// 5 core values from Konek culture playbook
const values = [
  { icon: Eye, key: 'clarity' },        // Rõ ràng
  { icon: Target, key: 'efficiency' },  // Hiệu quả
  { icon: Zap, key: 'learnfast' },      // Học nhanh
  { icon: Heart, key: 'respect' },      // Tôn trọng
  { icon: Shield, key: 'security' },    // Bảo mật
]

export function AboutSection() {
  const t = useTranslations('about')

  return (
    <Section id="gioi-thieu">
      <SectionHeader>
        <SectionLabel>{t('label')}</SectionLabel>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('subtitle')}</SectionDescription>
      </SectionHeader>

      {/* Two Column About */}
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl aspect-[4/3] flex items-center justify-center">
            <div className="text-center text-gray-400">
              <div className="text-6xl mb-2">👥</div>
              <p className="text-sm">Team Photo</p>
            </div>
          </div>
          {/* Experience Badge */}
          <div className="absolute -bottom-6 right-8 bg-navy-700 text-white px-6 py-4 rounded-xl text-center">
            <div className="text-3xl font-bold">10+</div>
            <div className="text-sm opacity-90">{t('experience')}</div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-navy-900 mb-4">
            {t('contentTitle')}
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            {t('contentDesc')}
          </p>
          <ul className="space-y-4">
            {featureKeys.map((key) => (
              <li key={key} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-ocean-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={14} className="text-ocean-600" />
                </div>
                <span className="text-gray-700">{t(`features.${key}`)}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Core Values */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gray-50 rounded-3xl p-8 md:p-12"
      >
        <h3 className="text-2xl font-bold text-navy-900 text-center mb-10">
          {t('valuesTitle')}
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {values.map((value) => (
            <div key={value.key} className="text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-ocean-50 to-sky/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                <value.icon size={24} className="text-ocean-600" />
              </div>
              <h4 className="font-semibold text-navy-900 mb-2">
                {t(`values.${value.key}.title`)}
              </h4>
              <p className="text-sm text-gray-600">
                {t(`values.${value.key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
