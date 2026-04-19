/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        second: "#c4ff00", // striking neon yellow/green
        background: "#050505", // deep luxury black
        foreground: "#f8f9fa", // off-white for text
        muted: "#737373", // neutral gray for muted text
        accent: "#ff3366", // secondary accent
        card: "#111111", // slightly lighter black for cards
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        mono: ["Space Mono", "monospace"], // adding a mono font for tech feel
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 8s linear infinite",
        "loader-slide": "loaderSlide 2s cubic-bezier(0.77, 0, 0.175, 1) forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        loaderSlide: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-100%)" },
        }
      }
    },
  },
  plugins: [],
});
