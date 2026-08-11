/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        ordixa: {
          bg: '#f2f4f2',
          sidebar: '#151815',
          sidebarHover: '#202520',
          sidebarBorder: '#262d26',
          green: '#28b423',
          greenHover: '#229e1e',
          greenLight: '#e9f8e8',
          greenBorder: '#bdf0bb',
          lime: '#a3e635',
          dark: '#111827',
          card: '#ffffff',
          border: '#e4ebe4',
        },
        primary: {
          50: '#e9f8e8',
          100: '#d3f2cf',
          500: '#28b423',
          600: '#229e1e',
          700: '#1b8018',
        },
      },
      boxShadow: {
        'ordixa': '0 4px 20px -2px rgba(0, 0, 0, 0.04), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'ordixa-lg': '0 10px 30px -4px rgba(0, 0, 0, 0.06), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'ordixa-green': '0 8px 24px -4px rgba(40, 180, 35, 0.35)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
