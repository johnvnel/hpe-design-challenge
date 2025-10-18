/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        site: {
          black: "#1c1c1c",
          lime: "#e9f03f",
          soft: "#f4f4f4",
          graypanel: "#efefef"
        }
      },
      fontFamily: {
        display: ["'Urbanist'", "sans-serif"],
        body: ["'Urbanist'", "sans-serif"]
      }
    }
  },
  plugins: []
}