/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF9F3',
          100: '#D6F0E1',
          200: '#B0E2C7',
          300: '#7ACC9F',
          400: '#3CB277',
          500: '#168A57',
          600: '#0F6F46',
          700: '#0D5838',
          800: '#0D432C',
          900: '#0B2F20',
          950: '#072217',
        },
        surface: {
          DEFAULT: '#F7F9F8',
          card: '#FFFFFF',
          muted: '#F0F4F2',
          border: '#E3EAE6',
        },
        ink: {
          DEFAULT: '#0E1F17',
          secondary: '#4C5F55',
          muted: '#6E8076',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(14, 31, 23, 0.04), 0 8px 24px -12px rgba(14, 31, 23, 0.08)',
        phone: '0 24px 60px -16px rgba(7, 34, 23, 0.24), 0 0 0 1px rgba(7, 34, 23, 0.08)',
        soft: '0 12px 32px -12px rgba(15, 111, 70, 0.16)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
