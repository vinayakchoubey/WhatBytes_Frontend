import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#0758a9',
          cta: '#025cbd',
          'cta-hover': '#034ea2',
          dark: '#072750',
          footer: '#012c61',
          circle: '#1565c0',
          ice: '#eafaff',
        },
        surface: {
          page: '#fafbff',
          card: '#ffffff',
          subtle: '#f3f6fc',
        },
        border: {
          subtle: '#e6ecf5',
        },
        ink: {
          heading: '#082243',
          body: '#0f172a',
          muted: '#475569',
          star: '#324e7d',
          'star-empty': '#cbd5e1',
        },
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(8, 34, 67, 0.06), 0 1px 3px 0 rgba(8, 34, 67, 0.04)',
        medium: '0 8px 24px -4px rgba(8, 34, 67, 0.10), 0 2px 6px -1px rgba(8, 34, 67, 0.05)',
        lifted: '0 16px 32px -8px rgba(8, 34, 67, 0.15), 0 4px 12px -2px rgba(8, 34, 67, 0.06)',
        glow: '0 8px 24px -4px rgba(2, 92, 189, 0.44)',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite linear',
      },
    },
  },
  plugins: [],
};

export default config;

