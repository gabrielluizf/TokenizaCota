/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F4F2ED',
        sand: '#EAE6DC',
        card: '#FAF8F3',
        ink: '#241F1B',
        charcoal: '#2C2924',
        muted: '#5C5852',
        petrol: {
          DEFAULT: '#2C2924',
          dark: '#1D1A17',
          light: '#EAE6DC',
        },
        terracotta: {
          DEFAULT: '#8A6943',
          dark: '#6E5232',
          light: '#F3ECE2',
        },
        bronze: {
          DEFAULT: '#8A6943',
          accent: '#A0805A',
          light: '#F3ECE2',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
