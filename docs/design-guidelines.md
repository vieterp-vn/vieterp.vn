# VietERP Design Guidelines (Konek Brand)

**Synced with:** Konek Brand Guidelines v1.0

---

## 1. Color Palette

### Primary (Navy)
| Token | Hex | Usage |
|-------|-----|-------|
| navy-900 | #0F1F38 | Strong emphasis, dark mode |
| navy-700 | #1B365D | Logo, headings, primary buttons |
| navy-500 | #2D4A6F | Primary text |
| navy-300 | #5B7BA3 | Secondary text |
| navy-100 | #C5D3E8 | Hover states, borders |
| navy-50 | #E8EDF4 | Backgrounds, disabled states |

### Secondary (Ocean Blue)
| Token | Hex | Usage |
|-------|-----|-------|
| ocean-700 | #2E6DB5 | Dark variant |
| ocean-500 | #4A90D9 | Buttons, links, CTAs |
| ocean-100 | #C9E0F5 | Hover, active states |
| ocean-50 | #EBF4FC | Light backgrounds |

### Accent
| Token | Hex | Usage |
|-------|-----|-------|
| sky | #7CB9E8 | Highlights, accents |

### Neutrals
| Token | Hex | Usage |
|-------|-----|-------|
| white | #FFFFFF | Backgrounds, cards |
| gray-50 | #F5F7FA | Section backgrounds |
| gray-400 | #6B7280 | Borders, disabled |
| gray-600 | #374151 | Secondary text |
| gray-900 | #1F2937 | Body text |

### Semantic
| Token | Hex | Usage |
|-------|-----|-------|
| success | #10B981 | Success states |
| error | #EF4444 | Error states |
| warning | #F59E0B | Warning states |

---

## 2. Typography

### Font
**Be Vietnam Pro** (400, 500, 600, 700) - Designed for Vietnamese

```html
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Hierarchy
| Level | Size | Weight | Line Height |
|-------|------|--------|-------------|
| Hero | 56px/3.5rem | 700 | 1.2 |
| H1 | 40px/2.5rem | 700 | 1.2 |
| H2 | 32px/2rem | 600 | 1.3 |
| H3 | 24px/1.5rem | 600 | 1.4 |
| Body | 16px/1rem | 400 | 1.6 |
| Small | 14px/0.875rem | 400 | 1.5 |

---

## 3. Spacing (8px Grid)

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Micro spacing |
| sm | 8px | Component padding |
| md | 16px | Element spacing |
| lg | 24px | Section spacing |
| xl | 32px | Major sections |
| 2xl | 48px | Page sections |

### Container
- Max width: 1200px
- Mobile margins: 16px
- Desktop margins: 32px

---

## 4. Component Styles

### Buttons
```css
/* Primary */ bg-navy-700 text-white hover:bg-ocean-500 px-6 py-3 rounded-lg font-medium
/* Secondary */ bg-transparent border-2 border-navy-700 text-navy-700 hover:bg-navy-50
/* Sizes */ sm: px-4 py-2 text-sm | md: px-6 py-3 | lg: px-8 py-4 text-lg
```

### Cards
```css
bg-white rounded-xl shadow-sm border border-navy-100 p-6 hover:shadow-md transition-shadow
```

### Forms
```css
/* Input */ border border-navy-100 rounded-lg px-4 py-3 focus:ring-2 focus:ring-ocean-500 focus:border-transparent
/* Label */ text-gray-600 font-medium text-sm mb-2
```

---

## 5. Animation

- Duration: 150-300ms for UI, 400-600ms for reveals
- Easing: `ease-out` entrances, `ease-in-out` state changes
- Respect `prefers-reduced-motion: reduce`

---

## 6. Responsive Breakpoints

| Breakpoint | Width |
|------------|-------|
| mobile | <640px |
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |

---

## 7. Assets

### Logo
- **Primary**: `/public/images/logo.svg` (konek-full-clean)
- **Icon**: `/public/images/logo-icon.svg`
- **Min height**: 32px navbar, 48px footer

### Favicons
- Located in `/public/favicons/`

### Icons
- **Library**: Lucide React
- **Sizes**: 16px (inline), 20px (buttons), 24px (standalone)

---

## 8. Contact Info

| Field | Value |
|-------|-------|
| Email | hi@konek.vn |
| Phone | 0924.400.003 |
| Address | 66 Võ Văn Tần, Phường Thanh Khê, Đà Nẵng |
| Company | Công ty TNHH VIETERP |

---

## 9. Tailwind Config

```js
// tailwind.config.ts
module.exports = {
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#E8EDF4',
          100: '#C5D3E8',
          300: '#5B7BA3',
          500: '#2D4A6F',
          700: '#1B365D',
          900: '#0F1F38',
        },
        ocean: {
          50: '#EBF4FC',
          100: '#C9E0F5',
          500: '#4A90D9',
          700: '#2E6DB5',
        },
        sky: '#7CB9E8',
      },
      fontFamily: {
        sans: ['Be Vietnam Pro', 'system-ui', 'sans-serif'],
      },
    },
  },
}
```

---

## 10. Accessibility

- Navy 700 on White: **8.5:1** (AAA)
- Ocean 500 on White: **3.2:1** (large text only)
- Touch targets: 44x44px minimum
- Focus states: `ring-2 ring-ocean-500`
