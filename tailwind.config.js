/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDFB',
          100: '#FFF8F3',
          200: '#FDF1E8',
        },
        blush: {
          50: '#FFF5F7',
          100: '#FCE7F0',
          200: '#FAD1E2',
          300: '#F4AECB',
          400: '#E77FA9',
          500: '#D45B8C',
        },
        lavender: {
          50: '#FAF7FF',
          100: '#F1EAFF',
          200: '#E3D5FA',
          300: '#CEB6F4',
          400: '#AE8BE8',
        },
        plum: {
          700: '#5A4356',
          800: '#453142',
          900: '#332230',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -15px rgba(173, 114, 146, 0.18)',
        glow: '0 0 40px -8px rgba(231, 127, 169, 0.32)',
      },
    },
  },
  plugins: [],
};
