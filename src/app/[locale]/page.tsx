import { setRequestLocale } from 'next-intl/server'
import { HeroSection, AboutSection, ProjectsSection, ContactSection } from '@/components/sections'

interface Props {
  params: Promise<{ locale: string }>
}

export default async function Home({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </>
  )
}
