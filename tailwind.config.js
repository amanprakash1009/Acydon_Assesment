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
          DEFAULT: '#F7F5F0',
          50: '#FCFBF9',
          100: '#F7F5F0',
          200: '#EFECE6',
          300: '#E3DDD4',
          400: '#CEC5B7',
        },
        ink: {
          DEFAULT: '#191A1C',
          light: '#222428',
          muted: '#4A4D55',
          border: '#33363D',
        },
        rust: {
          DEFAULT: '#D95338',
          hover: '#C2442B',
          light: '#FDF1EE',
          border: '#F6D5CD',
        },
        sage: {
          DEFAULT: '#4A6B6C',
          light: '#F0F4F4',
          border: '#D0DCDB',
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(25, 26, 28, 0.05), 0 2px 6px -1px rgba(25, 26, 28, 0.03)',
        'card': '0 12px 32px -8px rgba(25, 26, 28, 0.08), 0 0 0 1px rgba(25, 26, 28, 0.04)',
        'rust-glow': '0 0 20px -4px rgba(217, 83, 56, 0.3)',
      }
    },
  },
  plugins: [],
}
