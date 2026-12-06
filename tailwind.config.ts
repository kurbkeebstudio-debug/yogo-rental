import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#222936",
        night: "#2c3545",
        gold: "#c9a45c",
        sand: "#f5efe4",
      },
      fontFamily: {
        serif: ["Georgia", "'Noto Serif Thai'", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
