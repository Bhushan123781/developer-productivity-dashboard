/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        brand: {
          purple: '#7F77DD',
          teal:   '#1D9E75',
          coral:  '#D85A30',
          amber:  '#BA7517',
          blue:   '#378ADD',
        }
      }
    },
  },
  plugins: [],
}
