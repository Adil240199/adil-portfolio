import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#16233A",
        navy: "#1F2A3A",
        paper: "#F7F5F0",
        mist: "#EEF1F4",
        slate: "#6B7787",
        gold: "#EDB35B",
        deepblue: "#0B5777",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["\"Archivo\"", "Inter", "system-ui", "sans-serif"],
      },
      maxWidth: { shell: "76rem" },
    },
  },
  plugins: [],
};
export default config;
