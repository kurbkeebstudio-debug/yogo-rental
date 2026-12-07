import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1c2a40",
        night: "#102647",
        deep: "#0a1a33",
        cream: "#f7f4ed",
        gold: "#c9a45c",
        sand: "#e8d3a2",
      },
      fontFamily: {
        serif: ["Georgia", "'Noto Serif Thai'", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
