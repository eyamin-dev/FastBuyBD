import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        /* Primary — orange. 600 is the button/link shade and clears 4.5:1 on white. */
        brand: {
          50: '#fff6ed',
          100: '#ffe9d5',
          200: '#fed0aa',
          300: '#fdb174',
          400: '#fb8a3c',
          500: '#ee6b0c',
          600: '#c74a07',
          700: '#a33c07',
          800: '#82320a',
          900: '#6b2b0c',
        },
        /* Secondary — rose, kept for discounts and alerts so they stay distinct
           from the orange primary. */
        accent: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#e11d48',
          600: '#be123c',
          700: '#9f1239',
          800: '#881337',
          900: '#701a3a',
        },
        /* Warm neutrals — a cool/blue grey would fight the orange. */
        ink: {
          50: '#faf8f7',
          100: '#f2efed',
          200: '#e3ded9',
          300: '#c9c1ba',
          400: '#948a81',
          500: '#7d746c',
          600: '#5f5851',
          700: '#4a443f',
          800: '#37322e',
          900: '#1c1917',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)',
        'card-hover': '0 8px 24px rgba(16, 24, 40, 0.08)',
        pop: '0 12px 32px rgba(16, 24, 40, 0.12)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(16px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.25s ease-out',
        'slide-in-right': 'slide-in-right 0.25s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
