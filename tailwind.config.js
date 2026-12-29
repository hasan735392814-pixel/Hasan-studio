/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mint: {
          DEFAULT: '#38D9C5',
          50: '#ecfdf8',
          100: '#d1faee',
          200: '#a7f3e0',
          300: '#6ee7d0',
          400: '#3ee0c2',
          500: '#24D6B5',
          600: '#12ab8f',
          700: '#0f8773',
          800: '#116a5c',
          900: '#11574c',
        },
        'deep-teal': {
          DEFAULT: '#0E303A',
          50: '#f0f7f9',
          100: '#d9ecef',
          200: '#b3d9df',
          300: '#84bcc7',
          400: '#5298a8',
          500: '#337a8c',
          600: '#256273',
          700: '#1f4f5e',
          800: '#1a414d',
          900: '#0E303A',
          950: '#071A25',
        },
        'soft-violet': {
          DEFAULT: '#8B7CF6',
          100: '#efe9fe',
          200: '#ddd2fc',
          300: '#b6aafc',
          400: '#8B7CF6',
          500: '#7461e8',
          600: '#6249d6',
        },
        navy: {
          50: '#eef4f8',
          100: '#d8e4ee',
          200: '#b2c8dc',
          300: '#7fa3c0',
          400: '#4f7ba0',
          500: '#33607f',
          600: '#26364b',
          700: '#17243a',
          800: '#111d32',
          900: '#0b1424',
          950: '#080f1e',
        },
      },
      fontFamily: {
        sans: ['Sora', 'Inter', 'Tajawal', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        float: 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
};
