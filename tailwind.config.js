/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],

  theme: {
    fontFamily: {
      sans: ["Almarai", "sans-serif"], // الخط الافتراضي
      display: ["Tajawal", "sans-serif"],
      body: ["IBM Plex Sans Arabic", "sans-serif"],
    },
  },

  plugins: [],
};