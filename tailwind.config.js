/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F1D2B',
        ink2: '#16293B',
        ivory: '#F6F2EA',
        ivory2: '#EDE7DB',
        bronze: '#A8834F',
        bronze2: '#8C6B3E',
        slate2: '#5B6773',
      },
      fontFamily: {
        display: ['"Noto Naskh Arabic"', 'Amiri', 'serif'],
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '1200px' },
      letterSpacing: { tight2: '-0.02em' },
    },
  },
  plugins: [],
};
