/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html", 
    "./src/**/*.{vue,js,ts,jsx,tsx}", 
    "./node_modules/flowbite/**/*.js"
  ],
  theme: {
    extend: {
      screens:{
        'xs': '340px'
      },
      margin:{
        '1.25': '0.325rem',
        '22': '5.5rem'
      },
      width:{
        '76': '19rem',
        '18': '4.5rem'
      },
      height:{
        '30': '7.5rem'
      },
      colors:{
        navBg: '#d9eee1',
        crimson: '#dc143c',
        readonly: '#e9ecef'
      },
      fontFamily:{
        roboto: ['Roboto'],
        bebasNeue: ['"Bebas Neue"'],
        quicksand: ['Quicksand']
      }
    },
  },
  plugins: [
    require('flowbite/plugin')
  ],
}

