/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        violet: {
          900: '#2E1065',
          800: '#4C1D95',
          700: '#6D28D9',
          600: '#7C3AED',
          500: '#8B5CF6',
          400: '#A78BFA',
          300: '#C4B5FD',
          100: '#EDE9FE',
        },
        teal: {
          900: '#042F2E',
          800: '#0F766E',
          700: '#0D9488',
          600: '#14B8A6',
          500: '#2DD4BF',
          300: '#99F6E4',
          100: '#CCFBF1',
        },
        warning: {
          500: '#F59E0B',
          100: '#FEF3C7',
        },
        error: {
          600: '#EF4444',
          700: '#DC2626',
        }
      },
      borderRadius: {
        '14': '14px',
      },
      backgroundImage: {
        'gradient-violet-teal': 'linear-gradient(135deg, #7C3AED, #14B8A6)',
      }
    },
  },
  plugins: [],
}
