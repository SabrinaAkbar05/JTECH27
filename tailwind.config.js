/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmos: {
          950: '#090211',
          900: '#10041c',
          850: '#170826',
          800: '#210c34',
        },
        brand: {
          plum: '#5b1846',
          'plum-dark': '#3e0e30',
          magenta: '#c026d3',
          amber: '#fca311',
          'amber-hover': '#e5920a',
          teal: '#22d3ee',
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
