/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // CSS-variable driven — dark/light mode flips automatically
        lime: 'rgb(var(--lime) / <alpha-value>)',
        studio: {
          black:   'rgb(var(--studio-bg)    / <alpha-value>)',
          s1:      'rgb(var(--studio-s1)    / <alpha-value>)',
          s2:      'rgb(var(--studio-s2)    / <alpha-value>)',
          border:  'rgb(var(--studio-bd)    / <alpha-value>)',
          border2: 'rgb(var(--studio-bd2)   / <alpha-value>)',
          cream:   'rgb(var(--studio-text)  / <alpha-value>)',
          muted:   'rgb(var(--studio-muted) / <alpha-value>)',
          muted2:  'rgb(var(--studio-muted2)/ <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['Outfit', 'sans-serif'],
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1',   transform: 'scale(1)' },
          '50%':      { opacity: '0.3', transform: 'scale(0.75)' },
        },
      },
      animation: {
        ticker: 'ticker 24s linear infinite',
        blink:  'blink 2.2s ease-in-out infinite',
      },
      borderRadius: {
        pill: '9999px',
      },
    },
  },
  plugins: [],
}
