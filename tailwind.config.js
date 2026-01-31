/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backdropBlur: {
        xs: '200px',
      },
      fontFamily: {
        sans: ['OnePiece', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}

export default config;