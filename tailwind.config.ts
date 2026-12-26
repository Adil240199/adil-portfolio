import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Light glass theme (reference): pale sky-blue page, deep navy text,
        // bright blue accent, frosted white cards.
        ink: "#0B1B33",
        night: "#EAF3FE",
        surface: "#FFFFFF",
        card: "#FFFFFF",
        paper: "#0B1B33",
        mist: "#EAF3FE",
        slate: "#46586E",
        gold: "#2B7FFF",
        deepblue: "#1F6FEB",
        pink: "#2B7FFF",
        lav: "#1F6FEB",
        violet: "#8FBBFF",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["\"Archivo\"", "Inter", "system-ui", "sans-serif"],
      },
      maxWidth: { shell: "80rem" },
    },
  },
  plugins: [],
};
export default config;
