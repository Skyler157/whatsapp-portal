/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBlue: "#1E40AF", // Blue
        secondary: "#EF4444", // Red
        accent: "#F59E0B", // Yellow
        background: "#F3F4F6", // Gray
        text: "#111827", // Dark Gray
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Merriweather", "serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  
}

