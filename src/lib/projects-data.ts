// Real projects from VietERP portfolio
// Data extracted from founder CV and client references

export type Project = {
  id: string
  category: 'manufacturing' | 'retail' | 'services' | 'logistics' | 'fintech'
  tags: string[]
  featured?: boolean
  international?: boolean
}

export const projects: Project[] = [
  // FEATURED - Major Fintech Client
  {
    id: 'vnpay',
    category: 'fintech',
    tags: ['Odoo', 'ERP', 'Fintech'],
    featured: true,
  },
  // Manufacturing
  {
    id: 'hungphat',
    category: 'manufacturing',
    tags: ['Production', 'Accounting', 'Project'],
  },
  {
    id: 'tuanhuy',
    category: 'manufacturing',
    tags: ['Full ERP', 'Sales', 'Inventory'],
  },
  // Retail / F&B
  {
    id: 'pizzahut',
    category: 'retail',
    tags: ['POS', 'Sales', 'F&B'],
  },
  {
    id: 'aikhinhin',
    category: 'retail',
    tags: ['POS', 'Sales', 'Hardware'],
  },
  // Logistics - International
  {
    id: 'beumer',
    category: 'logistics',
    tags: ['Purchasing', 'HR', 'Inventory'],
    international: true,
  },
  // Services - International
  {
    id: 'cxa',
    category: 'services',
    tags: ['CRM', 'Insurance', 'Customer Care'],
    international: true,
  },
]

export const categoryKeys = ['all', 'fintech', 'manufacturing', 'retail', 'services', 'logistics'] as const
export type CategoryKey = (typeof categoryKeys)[number]
