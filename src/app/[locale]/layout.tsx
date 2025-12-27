import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { Header, Footer } from '@/components/layout'
import '../globals.css'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export const metadata: Metadata = {
  title: 'VietERP - Giải pháp quản trị doanh nghiệp thông minh',
  description: 'VietERP cung cấp hệ thống ERP toàn diện, giúp doanh nghiệp Việt Nam tối ưu hóa quy trình và tăng trưởng bền vững.',
  keywords: ['ERP', 'Odoo', 'quản trị doanh nghiệp', 'chuyển đổi số', 'phần mềm quản lý'],
  authors: [{ name: 'VietERP' }],
  openGraph: {
    title: 'VietERP - Giải pháp ERP hàng đầu Việt Nam',
    description: 'Hệ thống ERP toàn diện cho doanh nghiệp Việt Nam',
    url: 'https://vieterp.vn',
    siteName: 'VietERP',
    locale: 'vi_VN',
    type: 'website',
  },
}

interface Props {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  // Validate locale
  if (!routing.locales.includes(locale as 'vi' | 'en')) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale)

  // Get messages for client components
  const messages = await getMessages()

  return (
    <html lang={locale} className="scroll-smooth">
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
