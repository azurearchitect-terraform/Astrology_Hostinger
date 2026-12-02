/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#05060c',
        charcoal: '#0f111a',
        'charcoal-light': '#1a1d2e',
        gold: '#d9b75c',
        gold2: '#f3dc9a',
        golddark: '#b8923a',
        text: '#e9ecf5',
        muted: '#9aa3bd',
        line: 'rgba(217,183,92,.22)',
        line2: 'rgba(255,255,255,.08)',
        success: '#7fe0b0',
        warning: '#ff8fa3',
        accent: 'var(--gold2)',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        manrope: ['Manrope', 'system-ui', 'sans-serif'],
      },
      animation: {
        spin: 'spin 120s linear infinite',
        'spin-reverse': 'spin 80s linear infinite reverse',
        'spin-slow': 'spin 90s linear infinite',
      },
      keyframes: {
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
