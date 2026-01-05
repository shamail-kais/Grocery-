/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // This creates a utility class 'font-montserrat'
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}