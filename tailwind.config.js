/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        paper: '#FAF9F6',
        ink: '#0F172A',
        // Hermosa brand (from HERMOSA - Logo): plum #42245A, lilac #EBE2F3
        plum: {
          50: '#F7F3FA', 100: '#EBE2F3', 200: '#D9C8E8', 300: '#BFA3D6', 400: '#9E78BD',
          500: '#7D54A0', 600: '#613A82', 700: '#42245A', 800: '#361C4A', 900: '#28143A', 950: '#1A0C26',
        },
        lilac: '#EBE2F3',
      },
    },
  },
  plugins: [],
};
