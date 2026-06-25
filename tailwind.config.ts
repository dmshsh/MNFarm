import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        sage: {
          50:  '#f8faf8',
          100: '#edf3ee',
          200: '#d4e6d6',
          400: '#86b88a',
          600: '#4a7c4f',
        },
        cream: '#fafff6',
      },
      fontFamily: {
        sans:    ['var(--font-outfit)', 'sans-serif'],
        display: ['var(--font-nunito)', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        blob: {
          '0%,100%': { borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%' },
          '33%':     { borderRadius: '30% 70% 40% 60% / 60% 30% 70% 40%' },
          '66%':     { borderRadius: '50% 50% 30% 70% / 40% 70% 30% 60%' },
        },
      },
      animation: {
        blob: 'blob 10s ease-in-out infinite',
        'blob-slow': 'blob 14s ease-in-out infinite reverse',
      },
    },
  },
  plugins: [],
}
export default config
