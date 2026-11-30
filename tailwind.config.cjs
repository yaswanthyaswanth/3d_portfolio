/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#020202",
        secondary: "#a1a1aa",
        tertiary: "#0a0a0c",
        "black-100": "#050507",
        "black-200": "#030304",
        "white-100": "#f5f5f7",
        amber: {
          accent: "#d4a373",
          light: "#e0a96d",
          dark: "#9c6d3d",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        mono: ["'Space Grotesk'", "'JetBrains Mono'", "monospace"],
        sans: ["'Poppins'", "sans-serif"],
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
        "liquid-sm": "inset 0 1px 1px 0 rgba(255, 255, 255, 0.35), 0 10px 25px -5px rgba(0, 0, 0, 0.5)",
        "liquid-md": "inset 0 1px 2px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 2px 0 rgba(0, 0, 0, 0.5), 0 20px 45px -10px rgba(0, 0, 0, 0.7)",
        "liquid-glow": "0 0 25px rgba(212, 163, 115, 0.25)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/assets/backgroungimage.png')",
      },
    },
  },
  plugins: [],
};
