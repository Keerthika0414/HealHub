/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#06b6d4',
          600: '#0891b2',
        },
        gradient: {
          start: '#06b6d4',
          middle: '#8b5cf6',
          end: '#ec4899',
        },
        lavender: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
        },
        beige: {
          50: '#fefcfb',
          100: '#fdf7f0',
          200: '#f9ede0',
          300: '#f4dcc0',
          400: '#ecc99a',
          500: '#e2b574',
          600: '#d4a259',
        },
        'soft-purple': {
          50: '#f8f7ff',
          100: '#f0edff',
          200: '#e6e0ff',
          300: '#d1c7ff',
          400: '#b8a8ff',
          500: '#9d85ff',
          600: '#8b5cf6',
        },
        coral: {
          50: '#fff5f5',
          100: '#ffe5e5',
          200: '#ffd1d1',
          300: '#ffb3b3',
          400: '#ff8a8a',
          500: '#ff6b6b',
          600: '#f56565',
        },
      },
    },
  },
  plugins: [],
}

