/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        surface: '#f9f9f9', ink: '#1a1c1c', muted: '#6B7280', industrial: '#E5E7EB', active: '#006d44', danger: '#ba1a1a', panel: '#ffffff'
      },
      fontFamily: { mono: ['JetBrains Mono', 'monospace'] }
    }
  },
  plugins: []
}
