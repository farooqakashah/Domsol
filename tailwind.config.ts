import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Derived from the live site's theme-color (#0f1620) and its warm
        // Mediterranean photography — not a generic palette.
        ink: {
          950: '#0f1620',
          900: '#141d2b',
          700: '#2c3a4f',
          500: '#5b6b80',
        },
        sand: {
          50: '#faf8f3',
          100: '#f3efe4',
          200: '#e9e2d0',
        },
        clay: {
          500: '#c17a4f',
          600: '#a8663f',
        },
        gold: {
          400: '#c9a15a',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        card: '0.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
