/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./app/plugins/**/*.{js,ts}",
    "./app/app.vue",
    "./app/error.vue",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#137fec",
        "primary-hover": "#0f6ac6",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "surface-dark": "#1c2127",
        "card-dark": "#1c242d",
        "surface-border": "#283039",
        "surface-light": "#ffffff",
        "card-light": "#ffffff",
        "text-secondary": "#9dabb9",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "body": ["Noto Sans", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
