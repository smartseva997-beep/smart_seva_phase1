import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        teal: { 900: "#0b3b3c", 800: "#0f4c4d", 700: "#14625f" },
        seva: { green: "#1f7a4d", gold: "#c9a227", cream: "#fbf6e9" },
      },
    },
  },
  plugins: [],
};
export default config;
