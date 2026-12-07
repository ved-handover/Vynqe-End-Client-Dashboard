/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        brand: {
          blue: '#174EA6',
          'blue-light': '#E8F0FE',
          'blue-mid': '#1A56C4',
          red: '#A50E0E',
          'red-light': '#FDECEA',
          orange: '#E37400',
          'orange-light': '#FEF3E2',
          green: '#0D652D',
          'green-light': '#E6F4EA',
        },
        sidebar: {
          bg: '#111827',
          text: '#D1D5DB',
          active: '#174EA6',
          hover: 'rgba(255,255,255,0.07)',
        },
        surface: {
          bg: '#F5F7FA',
          card: '#FFFFFF',
          border: 'rgba(0,0,0,0.08)',
          'border-strong': 'rgba(0,0,0,0.14)',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-md': '0 4px 6px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.04)',
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
    },
  },
  plugins: [],
};
