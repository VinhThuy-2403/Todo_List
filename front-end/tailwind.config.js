/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Nature / Minimal palette
        forest: {
          50:  '#f0f7f4',
          100: '#dcede5',
          200: '#bbdacc',
          300: '#8ec0ac',
          400: '#5da088',
          500: '#3d856c',
          600: '#2d6a57',
          700: '#265647',
          800: '#214539',
          900: '#1c3930',
        },
        sage: {
          50:  '#f5f8f5',
          100: '#e8f0e8',
          200: '#d2e2d2',
          300: '#aecbae',
          400: '#82ab82',
          500: '#618e61',
          600: '#4c734c',
          700: '#3e5d3e',
          800: '#344c34',
          900: '#2b402b',
        },
        parchment: {
          50:  '#fdfbf7',
          100: '#faf5ec',
          200: '#f5ecd8',
          300: '#edddbd',
          400: '#e2c99a',
          500: '#d4b47a',
          600: '#c09a5e',
          700: '#a07f4a',
          800: '#836739',
          900: '#6c5430',
        },
        cream: '#fefcf6',
        paper: '#f8f4eb',
      },
      fontFamily: {
        sans:   ['Inter', 'Outfit', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        inter:  ['Inter', 'sans-serif'],
      },
      animation: {
        'page-in':  'pageIn 0.4s ease-out forwards',
        'page-out': 'pageOut 0.3s ease-in forwards',
        'fade-in':  'fadeIn 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'wiggle':   'wiggle 0.3s ease-in-out',
      },
      keyframes: {
        pageIn: {
          '0%':   { transform: 'rotateX(-90deg)', opacity: '0', transformOrigin: 'top center' },
          '100%': { transform: 'rotateX(0deg)',   opacity: '1', transformOrigin: 'top center' },
        },
        pageOut: {
          '0%':   { transform: 'rotateX(0deg)',   opacity: '1', transformOrigin: 'top center' },
          '100%': { transform: 'rotateX(-90deg)', opacity: '0', transformOrigin: 'top center' },
        },
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%':   { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%':      { transform: 'rotate(2deg)' },
        },
      },
      boxShadow: {
        notebook: '4px 4px 20px rgba(0,0,0,0.12), -2px -2px 10px rgba(255,255,255,0.8)',
        'notebook-sm': '2px 2px 12px rgba(0,0,0,0.08)',
        'inner-soft': 'inset 0 2px 6px rgba(0,0,0,0.05)',
      },
    },
  },
  plugins: [],
}