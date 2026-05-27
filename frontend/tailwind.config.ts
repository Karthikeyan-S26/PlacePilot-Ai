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
        background: '#0A0A0F',
        foreground: '#FFFFFF',
        primary: {
          DEFAULT: '#6C63FF',
          dark: '#554CDB',
          light: '#8B85FF',
        },
        secondary: {
          DEFAULT: '#00D4AA',
          dark: '#00B08D',
          light: '#33E0BB',
        },
        accent: {
          DEFAULT: '#FF6B6B',
          dark: '#E84A4A',
          light: '#FF8E8E',
        },
        card: {
          DEFAULT: '#12121A',
          border: '#1E1E2E',
        },
        muted: '#8B8BA7',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in-right': 'slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { 
            boxShadow: '0 0 15px rgba(108, 99, 255, 0.2)',
            borderColor: 'rgba(108, 99, 255, 0.3)'
          },
          '50%': { 
            boxShadow: '0 0 25px rgba(108, 99, 255, 0.5)',
            borderColor: 'rgba(108, 99, 255, 0.6)'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
