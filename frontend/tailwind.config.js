/** @type {import('tailwindcss').Config} */
import scrollbar from "tailwind-scrollbar";

export default{
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Optional: your custom colors
        primary: "#242424",
        secondary: "#dee7ed",
        accent: "#1e40af",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
    },
  },
  plugins: [
    scrollbar, // enable thin, styled scrollbars
  ],
};
