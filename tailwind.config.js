/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b0f19',
        surface: '#111827',
        border: '#1f2937',
        accent: '#facc15',
        'accent-2': '#f59e0b',
      },
    },
  },
  plugins: [],
}
