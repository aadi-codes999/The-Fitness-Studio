/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          black: '#050505',
          charcoal: '#111111',
          surface: '#181818',
          card: '#141414',
          border: '#262626',
          red: '#E50914',
          'red-dark': '#B20710',
          'red-glow': 'rgba(229, 9, 20, 0.35)',
          white: '#FFFFFF',
          grey: '#A0A0A0',
          muted: '#737373',
        }
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'Anton', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
        sans: ['Montserrat', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'red-sm': '0 0 15px rgba(229, 9, 20, 0.25)',
        'red-md': '0 0 30px rgba(229, 9, 20, 0.35)',
        'red-lg': '0 0 50px rgba(229, 9, 20, 0.45)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}

