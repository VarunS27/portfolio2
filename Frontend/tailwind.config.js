/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      animation: {
        clouds: "clouds 60s linear infinite",
        stars: "stars 80s linear infinite",
      },
      keyframes: {
        clouds: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        stars: {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(-10%)" },
        },
        keyframes: {
          float: {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(-10px)" },
          },
        }
      },
    },
  },
  plugins: [],
}
