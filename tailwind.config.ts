import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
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
  plugins: [],
}
export default config
