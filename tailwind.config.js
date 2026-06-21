/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf9ed',
          100: '#faf0cc',
          200: '#f5de95',
          300: '#f0ca5a',
          400: '#ecb830',
          500: '#c9973a',
          600: '#b07c28',
          700: '#8c5f1f',
          800: '#6e4918',
          900: '#4f3310',
        },
        blush: {
          50: '#fdf4f5',
          100: '#fce8ea',
          200: '#f8cfd3',
          300: '#f4adb3',
          400: '#ed7f89',
          500: '#e05563',
          600: '#c9374a',
          700: '#a8283a',
          800: '#8b2332',
          900: '#73202d',
        },
        champagne: '#f7e8c8',
        charcoal: '#0e0a14',
        ink: '#1a0e1e',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        widest: '0.3em',
        ultra: '0.4em',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'scroll': 'scroll 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
