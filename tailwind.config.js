/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        panel: 'var(--surface-2)',
        line: 'var(--border)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        brand: {
          DEFAULT: '#E8521E',
          50: '#FEF3EC',
          100: '#FCE0D0',
          200: '#F9C0A1',
          300: '#F39A6D',
          400: '#EE733F',
          500: '#E8521E',
          600: '#C73F10',
          700: '#A0320D',
          800: '#7D2A11',
          900: '#5F2311',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,23,26,0.04), 0 1px 1px rgba(23,23,26,0.03)',
        pop: '0 12px 32px -12px rgba(23,23,26,0.18)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.125rem',
      },
    },
  },
  plugins: [],
}
