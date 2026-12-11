import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Dark cinematic theme (reference): near-black navy page, white text.
        ink: "#0A0D1A",
        night: "#0E1226",
        surface: "#141A2E",
        card: "#181F38",
        paper: "#F4F6FB",
        mist: "#121829",
        slate: "#98A2B8",
        gold: "#EDB35B",
        deepblue: "#0B5777",
        pink: "#F0A6D8",
        lav: "#C9A7F5",
        violet: "#A78BFA",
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
