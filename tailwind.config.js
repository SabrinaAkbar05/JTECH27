/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#06060f',
          900: '#0b0b1a',
          800: '#12122b',
          700: '#1a1a3e',
          600: '#252554',
        },
        brand: {
          amber: '#fca311',
          'amber-hover': '#e5920a',
          purple: '#9333ea',
          magenta: '#d946ef',
          teal: '#06b6d4',
          cyan: '#22d3ee',
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'Space Grotesk', 'sans-serif'],
        space: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'neon-amber': '0 0 25px rgba(252, 163, 17, 0.45)',
        'neon-purple': '0 0 30px rgba(168, 85, 247, 0.4)',
        'neon-teal': '0 0 30px rgba(6, 182, 212, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 8s linear infinite',
        'marquee': 'marquee 35s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}

