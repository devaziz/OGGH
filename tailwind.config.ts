import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAF7F2',
        ink: '#1A1A1A',
        accent: {
          DEFAULT: '#D14B2F',
          soft: '#F4D9C4',
        },
        trust: '#2C5F7C',
        highlight: '#F2C14E',
        muted: '#6B6863',
        border: '#E8E2D5',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Fraunces', 'ui-serif', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '68ch',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26,26,26,0.04), 0 8px 24px -12px rgba(26,26,26,0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
