/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./node_modules/flowbite/**/*.js" // add this line
  ],
  theme: {
    extend: {
      fontFamily: {
        barlow: ['"Barlow"', ...defaultTheme.fontFamily.sans]
      },
      colors: {
        blue: {
          400: '#5BB3F3',
          600: '#165AD5',
          800: '#002682',
          900: '#001D87',
          950: '#000943'
        },
        pink: {
          500: '#FF3AB9'
        }
        // yellow: {
        //   400: '#FFC21B'
        // },
        // cyan: {
        //   700: "#001C53",
        //   800: "#00297a",
        // },
      },
    },
  },
  plugins: [
    require('flowbite/plugin')
  ],
}