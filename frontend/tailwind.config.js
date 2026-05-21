/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        tea: {
          bg: '#1a1410',
          surface: '#2a2218',
          text: '#f5ede4',
          accent: '#c8956c',
          muted: '#7a6b5d'
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif']
      }
    }
  },
  plugins: []
};
