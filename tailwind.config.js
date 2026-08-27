/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#0C0C0C",
        ice: "#D7E2EA",
        magenta: "#E62E8B",
        ember: "#FF6A3D",
      },
      fontFamily: {
        kanit: ["Kanit", "sans-serif"],
        cairo: ["Cairo", "sans-serif"],
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(115deg, #E62E8B 0%, #FF6A3D 100%)",
      },
      borderRadius: {
        xl2: "40px",
        xl3: "50px",
        xl4: "60px",
      },
      keyframes: {
        "marquee-left": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-right": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        "marquee-left": "marquee-left 32s linear infinite",
        "marquee-right": "marquee-right 38s linear infinite",
      },
    },
  },
  plugins: [],
};
