/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        BwNistaInt: ["BwNistaInt-xBd", "sans-serif"], // fallback if font fails
        playfair: ["'Playfair Display'", "sans-serif"],
        roboto: ["'Roboto'", "sans-serif"],
      },
      keyframes: {
        slide: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }, // Move half (because we duplicated logos)
        },
      },
      animation: {
        slide: "slide 20s linear infinite",
      },
    },
  },
  plugins: [],
};
