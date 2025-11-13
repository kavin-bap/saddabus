/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2E7D32',
        secondary: '#FBC02D',
        background: '#FAFAFA',
        foreground: '#424242',
        error: '#D32F2F',
        success: '#00796B',
      },
      fontFamily: {
        heading: ['Poppins', 'Inter', 'sans-serif'],
        body: ['sans-serif'],
      },
    },
  },
  plugins: [],
}
