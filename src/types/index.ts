export interface Project {
  id: string
  titleKey: string
  categoryKey: string
  descriptionKey: string
  image: string
  tags: string[]
  featured?: boolean
  stats?: { labelKey: string; value: string }[]
}

export interface ContactFormData {
  name: string
  phone: string
  email: string
  company?: string
  message?: string
}
