/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        tartuffo: ['Tartuffo', 'sans-serif'],
        gustavo: ['Gustavo', 'sans-serif'],
      },
      colors: {
        background: "#FAF6F3",
        primary: "#5D4043",
        dark: "#30171B",
        sand: "#EBE0D8",
        beige: "#D3BFB0",
        soft: "#D4C2B8",
      },
      backgroundImage: {
        "fade-sand":
          "linear-gradient(180deg, rgba(235, 224, 216, 0) 0%, #EBE0D8 33.33%, #EBE0D8 66.67%, rgba(235, 224, 216, 0) 100%)",
        "radial-beige":
          "radial-gradient(53.35% 53.35% at 50% 0%, #D3BFB0 0%, rgba(235, 224, 216, 0) 100%)",
        "radial-sand":
          "radial-gradient(47.5% 47.94% at 50% 0%, #EBE0D8 0%, rgba(235, 224, 216, 0) 100%)",
        "radial-soft":
          "radial-gradient(72.32% 75.14% at 50.9% 0%, #D4C2B8 0%, rgba(212, 194, 184, 0) 100%)",
      },
    },
    plugins: [],
  },
};