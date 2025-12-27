export const siteConfig = {
  name: 'VietERP',
  url: 'https://vieterp.vn',
  contact: {
    email: 'hi@vieterp.vn',
    phone: '0924.400.003',
    address: '66 Võ Văn Tần, Phường Thanh Khê, Đà Nẵng',
    company: 'Công ty TNHH VIETERP',
  },
}

export const locales = ['vi', 'en'] as const
export type Locale = (typeof locales)[number]
