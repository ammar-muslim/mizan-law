/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0E1B2A',
        paper: '#F3EFE7',
        copper: '#A8814E',
        copper2: '#8A6437',
      },
      fontFamily: {
        display: ['"Aref Ruqaa"', '"Noto Naskh Arabic"', 'serif'],
        display2: ['Amiri', '"Noto Naskh Arabic"', 'serif'],
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: { shell: '1320px' },
      screens: { '3xl': '1700px' },
    },
  },
  plugins: [],
};
