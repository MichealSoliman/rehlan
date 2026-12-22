/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./assets/js/**/*.js"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
      },
    },
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
          800: '#1e3a8a',
          900: '#0f2744',
          950: '#08162b',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        whatsapp: '#25D366'
      },
      fontFamily: {
        sans: ['Tajawal', 'IBM Plex Sans Arabic', 'Readex Pro', 'sans-serif'],
        cairo: ['Tajawal', 'IBM Plex Sans Arabic', 'Readex Pro', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(15, 39, 68, 0.08), 0 2px 6px -1px rgba(15, 39, 68, 0.04)',
        'card-hover': '0 20px 25px -5px rgba(15, 39, 68, 0.12), 0 10px 10px -5px rgba(15, 39, 68, 0.04)',
        'floating': '0 10px 30px rgba(0, 0, 0, 0.18)',
      }
    },
  },
  plugins: [],
}
