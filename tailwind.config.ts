import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14181f",
        night: "#1d232d",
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
