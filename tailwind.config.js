/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        customDark: "#002f34",
      },
    },
    screens: {
      xs: "573px",     
      sm: "750px",     
      md: "1024px",     
      xl: "1280px",
      "2xl": "1536px",
    },
  },
  plugins: [
    require("flowbite/plugin"),
  ],
}
