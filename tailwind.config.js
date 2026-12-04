/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F5',
        ink: '#0F172A',
        muted: '#475569',
        petrol: {
          DEFAULT: '#0D5C63',
          dark: '#094348',
          light: '#E6F2F3',
        },
        terracotta: {
          DEFAULT: '#C85A17',
          dark: '#A34710',
          light: '#FDF0E8',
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
