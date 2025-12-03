/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx,css}',
    './routes/**/*.{js,jsx,ts,tsx,css}',
    './public/**/*.html'
  ],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      'light',
      'dark'
    ]
  }
};
