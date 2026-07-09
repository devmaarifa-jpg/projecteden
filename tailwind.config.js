/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      colors: {
        forest: {
          DEFAULT: '#2E7D52',
          dark: '#123524',
          mid: '#4FA377',
          light: '#D7F0E1',
        },
        maroon: {
          DEFAULT: '#7C2233',
          dark: '#5C1727',
        },
        parchment: {
          DEFAULT: '#E8E2D6',
          alt: '#DDD7CB',
          surface: '#F2F8F4',
        },
        terra: '#7C2233',
        gold: '#8C4B3A',
        ink: {
          DEFAULT: '#101913',
          mid: '#38443D',
          muted: '#6B7A71',
        },
      },
      animation: {
        marquee: 'marquee 48s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

