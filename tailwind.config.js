
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ── Custom breakpoints ─────────────────────────────
      screens: {
        'xs': '480px',   // Extra small — between mobile and sm
        // sm: 640px  (default)
        // md: 768px  (default)
        // lg: 1024px (default)
        // xl: 1280px (default)
      },

      // ── Colors ─────────────────────────────────────────
      colors: {
        brand: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        surface:  '#f0f2f8',
        border:   '#e2e5f0',
        heading:  '#1e2340',
        body:     '#3d4163',
        muted:    '#8b8fa8',
      },

      // ── Fonts ──────────────────────────────────────────
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },

      // ── Animation ──────────────────────────────────────
      animation: {
        'fade-up':    'fadeUp 0.4s ease-out both',
        'spin-slow':  'spin 1s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}