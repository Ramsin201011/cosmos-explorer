import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    fontFamily: { sans: ["Arial", "Vazirmatn", "sans-serif"] },
    colors: { space: { 950: "#050711", 900: "#090e1e", 800: "#111a30" } },
    boxShadow: { glow: "0 0 35px rgba(111,90,255,.22)" }
  }},
  plugins: []
};
export default config;
