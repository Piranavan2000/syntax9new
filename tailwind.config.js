/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Apple-like sans stack: Inter/SF Pro with robust fallbacks
        sans: [
          'Inter',
          'Inter var',
          'SF Pro Text',
          'SF Pro Display',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Helvetica Neue',
          'Arial',
          'Noto Sans',
          'Apple Color Emoji',
          'Segoe UI Emoji',
          'Segoe UI Symbol',
          'Noto Color Emoji',
        ],
      },
      letterSpacing: {
        tighter: '-0.02em',
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
};
