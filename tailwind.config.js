/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cursive: ['Dancing Script', 'cursive'],
        romantic: ['Great Vibes', 'cursive'],
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        rose: {
          dark: '#8B0000',
          primary: '#E11D48',
          light: '#FDA4AF',
        },
        'love-pink': '#FF69B4',
        gold: '#FFD700',
      },
    },
  },
  plugins: [],
}
