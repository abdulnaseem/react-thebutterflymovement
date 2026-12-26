/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // These add to Tailwind's defaults rather than replacing them.
    extend: {
      colors: {
        paper: "#F6F5F0",
        ink: { DEFAULT: "#1F2421", soft: "#5A605B" },
        forest: { DEFAULT: "#234A2C", dark: "#1A3821" },
        olive: { DEFAULT: "#666B3C", tint: "#E8E9DC" },
        bronze: "#85572A",
        // Programme colours: use only on that programme's own page.
        brawlers: "#B23A35",
        mat: "#454A50",
        rule: "#DAD9D1",
        field: "#83877F",
      },
      fontFamily: {
        display: ["Archivo", "Helvetica Neue", "Arial", "sans-serif"],
        reading: ["'Source Serif 4'", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
}

