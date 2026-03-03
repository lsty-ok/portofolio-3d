/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crimson: {
          DEFAULT: '#8B0000',
          light: '#C41E3A',
          dark: '#4A0000',
        },
        ember: {
          DEFAULT: '#D4A017',
          light: '#F5C842',
          dark: '#9A7010',
        },
        midnight: {
          DEFAULT: '#0A0A0F',
          light: '#12121A',
          mid: '#1C1C28',
        },
        ash: {
          DEFAULT: '#F5F0E8',
          dark: '#C8C0B0',
        },
        water: {
          DEFAULT: '#1E4D7B',
          light: '#2E7DC0',
          pale: '#A8C8E8',
        },
        sakura: {
          DEFAULT: '#FFB7C5',
          dark: '#E8899A',
        },
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        noto: ['"Noto Serif JP"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-aura': 'pulseAura 2s ease-in-out infinite',
        'slash': 'slash 0.5s ease-out forwards',
        'ink-splash': 'inkSplash 0.8s ease-out forwards',
        'breathe': 'breathe 4s ease-in-out infinite',
        'ember-rise': 'emberRise 3s ease-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseAura: {
          '0%, 100%': { boxShadow: '0 0 10px #8B000060, 0 0 20px #8B000030' },
          '50%': { boxShadow: '0 0 25px #8B0000A0, 0 0 50px #8B000060, 0 0 80px #8B000030' },
        },
        slash: {
          '0%': { transform: 'scaleX(0) rotate(-45deg)', opacity: '1' },
          '100%': { transform: 'scaleX(1) rotate(-45deg)', opacity: '0' },
        },
        inkSplash: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '60%': { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.03)', opacity: '1' },
        },
        emberRise: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(0.3)', opacity: '0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
