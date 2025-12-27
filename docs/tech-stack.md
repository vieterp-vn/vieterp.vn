# VietERP Portfolio - Tech Stack & Architecture

## Overview
Company portfolio website for vieterp.vn - modern, performant, SEO-optimized.

---

## Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.2+ | Framework (App Router) |
| TypeScript | 5.3+ | Type safety |
| React | 18.3+ | UI library |
| Node.js | 20 LTS | Runtime |

---

## Libraries

### Styling
- **Tailwind CSS 3.4+** - Utility-first CSS
- **tailwind-merge** - Class conflict resolution
- **clsx** - Conditional classes

### Animation
- **Framer Motion 11+** - Page transitions, scroll animations, micro-interactions

### Forms & Validation
- **React Hook Form 7+** - Form state management
- **Zod** - Schema validation

### Icons & Assets
- **Lucide React** - Icon library
- **next/image** - Image optimization
- **next/font** - Font optimization (Inter, Vietnamese-friendly)

### SEO & Analytics
- **next-seo** or built-in metadata API
- **Google Analytics 4** via next/script

---

## Project Structure

```
vieterp.vn/
├── src/
│   ├── app/                    # App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── lien-he/            # Contact page (Vietnamese URL)
│   │   └── du-an/              # Projects page
│   │
│   ├── components/
│   │   ├── ui/                 # Reusable: Button, Card, Input
│   │   ├── sections/           # Hero, About, Projects, Contact
│   │   └── layout/             # Header, Footer, Navigation
│   │
│   ├── lib/
│   │   ├── utils.ts            # Helper functions (cn, formatters)
│   │   └── constants.ts        # Site config, navigation links
│   │
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   │
│   └── styles/
│       └── globals.css         # Tailwind directives, custom CSS
│
├── public/
│   ├── images/                 # Static images
│   └── fonts/                  # Custom fonts if needed
│
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

---

## Key Architectural Decisions

### 1. App Router (Not Pages Router)
- Server Components by default = better performance
- Built-in metadata API for SEO
- Streaming and Suspense support

### 2. Server Components First
- Default to RSC; use `'use client'` only for interactivity
- Forms, animations, dropdowns = Client Components
- Static content = Server Components

### 3. Static Generation (SSG)
- Pre-render all pages at build time
- No database needed for portfolio
- Deploy to Vercel/Cloudflare

### 4. Component Pattern
```tsx
// ui/button.tsx - Reusable, variant-driven
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}
```

### 5. Vietnamese SEO
- Vietnamese URLs: `/du-an`, `/lien-he`, `/gioi-thieu`
- `lang="vi"` in html
- Open Graph with Vietnamese descriptions

---

## Development Workflow

### Commands
```bash
npm run dev          # Development server (localhost:3000)
npm run build        # Production build
npm run lint         # ESLint check
npm run type-check   # TypeScript check
```

### Code Quality
- ESLint + Prettier (format on save)
- Husky + lint-staged (pre-commit hooks)
- TypeScript strict mode

### Git Flow
- `main` = production
- `dev` = development
- Feature branches: `feat/hero-section`

---

## Performance Targets

| Metric | Target |
|--------|--------|
| Lighthouse Performance | 95+ |
| First Contentful Paint | <1.5s |
| Largest Contentful Paint | <2.5s |
| Bundle Size (JS) | <150KB |

---

## Deployment

**Platform:** Vercel (recommended) or Cloudflare Pages

**Environment:**
- Production: vieterp.vn
- Preview: Auto-deployed on PR

**CI/CD:**
- Auto-deploy on push to main
- Preview deployments for PRs

---

## Quick Start

```bash
npx create-next-app@latest vieterp.vn --typescript --tailwind --eslint --app --src-dir
cd vieterp.vn
npm install framer-motion react-hook-form zod lucide-react tailwind-merge clsx
npm run dev
```
