/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        Blue500:"hsl(215, 51%, 70%)",
        Cyan400:"hsl(178, 100%, 50%)",
        Cyan401:"hsla(178, 100%, 50%, 0.54)",
        Blue950:"hsl(217, 54%, 11%)",
        Blue900:"hsl(216, 50%, 16%)",
        Blue800:"hsl(215, 32%, 27%)",
        White: "hsl(0, 0%, 100%)"
      },
      fontFamily:{
        'outfit':['Outfit','san-serif']
      }
    },
  },
  plugins: [],
}