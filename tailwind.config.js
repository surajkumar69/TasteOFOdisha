/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          maroon: {
            DEFAULT: '#7A1C1C',
            dark: '#581313',
            light: '#9E2828',
          },
          terracotta: {
            DEFAULT: '#C85A32',
            light: '#E07750',
          },
          gold: {
            DEFAULT: '#D49B24',
            light: '#EAB84C',
          },
          cream: {
            DEFAULT: '#FDFBF7',
            dark: '#F4ECE1',
            muted: '#EDE4D8',
          },
          dark: {
            DEFAULT: '#1E1916',
            card: '#292320',
            text: '#1C1917',
          }
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'pattern-subtle': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%237a1c1c' fill-opacity='0.03' fill-rule='evenodd'%3E%3Cpath d='M30 30c0-5.523-4.477-10-10-10s-10 4.477-10 10 4.477 10 10 10 10-4.477 10-10zm10 10c0-5.523-4.477-10-10-10s-10 4.477-10 10 4.477 10 10 10 10-4.477 10-10z'/%3E%3C/g%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
