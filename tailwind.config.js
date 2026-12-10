/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        canvas: '#fafafa',
        ink: '#171717',
        workshop: {
          950: '#141415',
          900: '#19191b',
          850: '#232325',
          text: '#ededed',
          muted: '#a1a1a6',
        },
        accent: '#f97316',
      }
    },
  },
  plugins: [],
}