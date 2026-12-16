/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#174B3A', 700: '#133e30', 800: '#0f3126', 900: '#0b241c' },
        emerald: { DEFAULT: '#26815C', 400: '#3da577', 600: '#1f6a4b' },
        ivory: '#FAF8F2',
        beige: { DEFAULT: '#F0E9DC', 200: '#e6dcc9' },
        gold: { DEFAULT: '#D9A441', 600: '#bf8d2f' },
        charcoal: { DEFAULT: '#252B28', 500: '#4a524e', 400: '#6b7470' },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(23,75,58,0.25)',
        lift: '0 24px 50px -20px rgba(23,75,58,0.40)',
      },
      borderRadius: { '4xl': '2rem' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: { float: 'float 6s ease-in-out infinite', shimmer: 'shimmer 1.6s infinite' },
    },
  },
  plugins: [],
}
