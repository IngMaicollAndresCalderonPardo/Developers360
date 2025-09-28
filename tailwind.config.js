/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brandPurple: '#5B2BEA',
        brandPink: '#FF6EB4'
      }
    },
  },
  plugins: [],
}
