/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#17191C',
          50: '#F5F6F7',
          100: '#E4E7EA',
          200: '#B8BEC5',
          300: '#8A94A0',
          400: '#525B66',
          500: '#343B43',
          600: '#2A2F36',
          700: '#24282D',
          800: '#1D2024',
          900: '#17191C',
          950: '#0F1012',
        },
        graphite: {
          DEFAULT: '#24282D',
          light: '#2E3339',
          border: '#383E46',
        },
        silver: {
          DEFAULT: '#AEB6BF',
          light: '#D5D8DC',
          dark: '#85929E',
        },
        heritage: {
          DEFAULT: '#C5A059',
          gold: '#D4AF37',
          light: '#E2C68A',
          dark: '#9E7D36',
        },
        offwhite: '#F5F6F7',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Montserrat', 'Inter', 'sans-serif'],
      },
      screens: {
        xs: '375px',
      },
    },
  },
  plugins: [],
};

