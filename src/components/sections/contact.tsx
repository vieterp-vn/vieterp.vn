'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react'
import { Section, SectionHeader, SectionLabel, SectionTitle, SectionDescription } from '@/components/layout'
import { Button } from '@/components/ui'
import { Input, Textarea } from '@/components/ui/input'
import { siteConfig } from '@/lib/constants'

// Formspree endpoint - replace with your form ID
const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID'

export function ContactSection() {
  const t = useTranslations('contact')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const contactSchema = z.object({
    name: z.string().min(2, t('validation.nameRequired')),
    phone: z.string().min(10, t('validation.phoneInvalid')),
    email: z.string().email(t('validation.emailInvalid')),
    company: z.string().optional(),
    message: z.string().optional(),
  })

  type ContactFormData = z.infer<typeof contactSchema>

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        setIsSubmitted(true)
        reset()
      }
    } catch (error) {
      console.error('Form submission error:', error)
    }
  }

  const contactInfo = [
    {
      icon: MapPin,
      titleKey: 'info.address',
      content: (
        <>
          {siteConfig.contact.company}<br />
          {siteConfig.contact.address}
        </>
      ),
    },
    {
      icon: Phone,
      titleKey: 'info.phone',
      content: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phone.replace(/\./g, '')}`,
    },
    {
      icon: Mail,
      titleKey: 'info.email',
      content: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
    {
      icon: Clock,
      titleKey: 'info.hours',
      content: t('info.hoursValue'),
    },
  ]

  const trustBadges = [
    { icon: CheckCircle, key: 'ssl' },
    { icon: CheckCircle, key: 'response' },
    { icon: CheckCircle, key: 'free' },
  ]

  return (
    <Section id="lien-he">
      <SectionHeader>
        <SectionLabel>{t('label')}</SectionLabel>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('subtitle')}</SectionDescription>
      </SectionHeader>

      <div className="grid lg:grid-cols-5 gap-12">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 space-y-6"
        >
          {contactInfo.map((item) => (
            <div key={item.titleKey} className="flex gap-4">
              <div className="w-12 h-12 bg-ocean-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <item.icon size={20} className="text-ocean-600" />
              </div>
              <div>
                <h4 className="font-semibold text-navy-900 mb-1">{t(item.titleKey)}</h4>
                {item.href ? (
                  <a href={item.href} className="text-gray-600 hover:text-ocean-600 transition-colors">
                    {item.content}
                  </a>
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
                )}
              </div>
            </div>
          ))}

          {/* Map Placeholder */}
          <div className="mt-8 bg-gray-100 rounded-2xl h-48 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-3xl mb-1">🗺️</div>
              <p className="text-sm">Google Maps</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-3 bg-gray-50 rounded-3xl p-8"
        >
          <h3 className="text-xl font-bold text-navy-900 mb-6">{t('formTitle')}</h3>

          {isSubmitted ? (
            <div className="text-center py-12">
              <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
              <p className="text-lg font-medium text-navy-900">Cảm ơn bạn!</p>
              <p className="text-gray-600">Chúng tôi sẽ liên hệ sớm nhất.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label={t('form.name')}
                  placeholder="Nguyễn Văn A"
                  required
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  label={t('form.phone')}
                  placeholder="0909 xxx xxx"
                  required
                  error={errors.phone?.message}
                  {...register('phone')}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label={t('form.email')}
                  type="email"
                  placeholder="email@company.com"
                  required
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  label={t('form.company')}
                  placeholder="Công ty ABC"
                  {...register('company')}
                />
              </div>

              <Textarea
                label={t('form.message')}
                placeholder={t('form.messagePlaceholder')}
                {...register('message')}
              />

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? t('form.submitting') : t('form.submit')}
              </Button>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-6 pt-4 border-t border-gray-200">
                {trustBadges.map((badge) => (
                  <div key={badge.key} className="flex items-center gap-2 text-sm text-gray-500">
                    <badge.icon size={16} className="text-green-500" />
                    {t(`trust.${badge.key}`)}
                  </div>
                ))}
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  )
}
