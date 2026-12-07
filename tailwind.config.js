/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
       wiggleOnce: {
      '0%, 40%, 100%': { transform: 'rotate(0deg)' },
      '10%, 30%': { transform: 'rotate(8deg)' },
      '10%': { transform: 'rotate(-8deg)' },
     
    },
       slideInFromRight: {
      '0%': { opacity: '0.5', transform: 'translateX(24px)' },
      '100%': { opacity: '1', transform: 'translateX(0)' },
    },
       slideInFromLeft: {
      '0%': { opacity: '0.5', transform: 'translateX(-24px)' },
      '100%': { opacity: '1', transform: 'translateX(0)' },
    },
  },
  animation: {
    wiggleOnce: 'wiggleOnce 10s ease-in-out infinite',
    slideInFromRight: 'slideInFromRight 350ms ease-out',
    slideInFromLeft: 'slideInFromLeft 350ms ease-out',
  },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.hide-scrollbar': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
        },
        '.hide-scrollbar::-webkit-scrollbar': {
          display: 'none',
        },
      });
    },
  ],
}
