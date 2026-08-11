import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7fa',
          100: '#e4e9f2',
          200: '#c8d3e4',
          300: '#9fb1d0',
          400: '#6f87b6',
          500: '#4a689d',
          600: '#3a5283',
          700: '#2f4169',
          800: '#1f2c4a',
          900: '#0f172a',
          950: '#070b1a',
        },
        accent: {
          50: '#fdf9ed',
          100: '#faf0d0',
          200: '#f4df9f',
          300: '#ecc66b',
          400: '#e6ad3f',
          500: '#d9931f',
          600: '#bd7418',
          700: '#9a5617',
          800: '#7e461a',
          900: '#683a19',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
