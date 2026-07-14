/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d9ff',
          300: '#a5c0ff',
          400: '#7e9eff',
          500: '#6b84ff',
          600: '#5669f5',
          700: '#4a54d9',
          800: '#3d44c4',
          900: '#33389f',
        },
        slate: {
          25: '#fafbfc',
          50: '#f8f9fc',
          100: '#f0f2f7',
          200: '#e5e9f2',
          300: '#cfd6e8',
          400: '#a0abb8',
          500: '#7a8799',
          600: '#5a6675',
          700: '#3d4556',
          800: '#2b3442',
          900: '#141820',
        },
      },
    },
  },
  plugins: [],
};
