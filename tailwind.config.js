/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        edison: {
          red: '#D90429',
          redDark: '#A4031F',
          ink: '#111827',
          cloud: '#F7F8FB',
          line: '#E8ECF3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 18px 60px rgba(217, 4, 41, 0.18)',
        soft: '0 18px 48px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'edison-grid':
          'linear-gradient(rgba(217,4,41,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(217,4,41,0.12) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
