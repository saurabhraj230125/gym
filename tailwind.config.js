/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#f97316',
          red: '#ef4444',
          green: '#25D366',
        },
      },
      fontFamily: {
        heading: ['Teko', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(37, 211, 102, 0.45)',
      },
      backgroundImage: {
        'hero-overlay': 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,1) 100%)',
      },
    },
  },
  plugins: [],
};
