/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'boutique-white': '#FAFAFA',
        'boutique-gray': '#E5E7EB',
      },
    },
  },
  plugins: [],
}