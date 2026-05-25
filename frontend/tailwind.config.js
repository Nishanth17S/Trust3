/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2d6a2d',
          light: '#3d8b3d',
          dark: '#1e4d1e',
        },
        accent: {
          DEFAULT: '#e07b2a',
          light: '#f0954a',
          dark: '#c0621a',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
