/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#bae0ff',
          300: '#7cc5ff',
          400: '#38a3ff',
          500: '#0e85ff',
          600: '#0065d9',
          700: '#004fac',
          800: '#05448b',
          900: '#0a3973',
          950: '#07244a',
        },
      },
    },
  },
  plugins: [],
}
