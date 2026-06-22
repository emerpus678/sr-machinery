/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        accent: {
          DEFAULT: '#B0FF5D',
          hover: '#9AE84A',
          muted: '#1f2e12',
        },
        surface: {
          DEFAULT: '#121212',
          card: '#1a1a1a',
          border: '#2a2a2a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        accent: '0 10px 25px -5px rgba(176, 255, 93, 0.2)',
      },
    },
  },
  plugins: [],
}
