/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#173D36',
        paper: '#F3F1E9',
        copper: '#956240',
        copper2: '#285B50',
      },
      fontFamily: {
        display: ['"Noto Sans Arabic"', '"IBM Plex Sans Arabic"', 'sans-serif'],
        display2: ['"Noto Sans Arabic"', '"IBM Plex Sans Arabic"', 'sans-serif'],
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: { shell: '1320px' },
      screens: { '3xl': '1700px' },
    },
  },
  plugins: [],
};
