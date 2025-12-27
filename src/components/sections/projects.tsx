'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight, Globe } from 'lucide-react'
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from '@/components/layout'
import { cn } from '@/lib/utils'
import { projects, categoryKeys } from '@/lib/projects-data'

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const t = useTranslations('projects')

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <Section id="du-an" variant="gray">
      <SectionHeader>
        <SectionLabel>{t('label')}</SectionLabel>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('subtitle')}</SectionDescription>
      </SectionHeader>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categoryKeys.map((key) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={cn(
              'px-5 py-2.5 rounded-full text-sm font-medium transition-colors',
              activeCategory === key
                ? 'bg-navy-700 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-navy-300'
            )}
          >
            {t(`categories.${key}`)}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              'bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow',
              project.featured && 'md:col-span-2 md:grid md:grid-cols-2'
            )}
          >
            {/* Image Placeholder */}
            <div className={cn(
              'bg-gradient-to-br from-navy-50 to-ocean-50 flex items-center justify-center',
              project.featured ? 'aspect-auto min-h-[250px]' : 'aspect-video'
            )}>
              <div className="text-center text-navy-300">
                <div className="text-5xl mb-2">
                  {project.category === 'fintech' && '💳'}
                  {project.category === 'manufacturing' && '🏭'}
                  {project.category === 'retail' && '🛒'}
                  {project.category === 'services' && '🤝'}
                  {project.category === 'logistics' && '🚚'}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-gray-500 uppercase tracking-wide">
                  {t(`categories.${project.category}`)}
                </span>
                {project.international && (
                  <span className="inline-flex items-center gap-1 bg-ocean-50 text-ocean-600 px-2 py-0.5 rounded text-xs">
                    <Globe size={12} />
                    {t('badges.international')}
                  </span>
                )}
              </div>

              <h3 className={cn(
                'font-semibold text-navy-900 mb-3',
                project.featured ? 'text-xl' : 'text-lg'
              )}>
                {t(`items.${project.id}.title`)}
              </h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {t(`items.${project.id}.description`)}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href="#lien-he"
                className="inline-flex items-center gap-1 text-ocean-600 text-sm font-medium hover:text-ocean-700"
              >
                {t('viewDetails')}
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
