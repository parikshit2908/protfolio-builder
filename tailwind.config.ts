import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: 'hsl(var(--base))',
          fg: 'hsl(var(--base-fg))',
          muted: 'hsl(var(--base-muted))'
        },
        brand: {
          DEFAULT: 'hsl(var(--brand))',
          glow: 'hsl(var(--brand-glow))'
        }
      },
      boxShadow: {
        neo: '8px 8px 16px rgba(0,0,0,0.35), -8px -8px 16px rgba(255,255,255,0.05)'
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)'
      },
      backgroundSize: {
        grid: '32px 32px'
      }
    },
  },
  plugins: [],
} satisfies Config




