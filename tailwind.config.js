/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          plum: '#5b1846',
          'plum-dark': '#431033',
          'plum-light': '#7a235f',
          navy: '#1e2547',
          amber: '#d97706',
          'amber-hover': '#b45309',
          gold: '#f59e0b',
          teal: '#0e7490',
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
