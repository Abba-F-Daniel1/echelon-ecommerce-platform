/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#6E3640",
        "background": "#282828",
        "text": "#FFFFFF",
        "accent": "#ECECEC",
        'custom-red': '#FF3333',
        'custom-gray': '#6C6C6C',
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'system-ui', 'sans-serif'],
        'satoshi': ['Satoshi', 'system-ui', 'sans-serif'],
      },
      screens: {
        'xl': '1280px'
      }
    },
  },
  plugins: [],
}

