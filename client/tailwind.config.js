/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4F46E5', // Deep Blue (Adjusted for PDF look)
          dark: '#3730a3',
        },
        secondary: {
          DEFAULT: '#F97316', // Bright Orange
          hover: '#EA580C',
        },
        dark: '#1F2937', // Dark Gray for text/footer
        light: '#F3F4F6'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}