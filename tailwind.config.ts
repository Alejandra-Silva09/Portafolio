import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rosegold: {
          50: '#fdf7f8',
          100: '#fbeff1',
          200: '#f8e0e4',
          300: '#f2c1c9',
          400: '#e797a4',
          500: '#d96c7e',
          DEFAULT: '#B76E79', // Classic Rose Gold
          600: '#a35561',
          700: '#89434d',
          800: '#723942',
          900: '#5f3239',
        },
        soft: {
          blush: '#F5E6E8',
          cream: '#FFF9F5',
          champagne: '#F7E7CE',
          taupe: '#9F8C8A',
        }
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
