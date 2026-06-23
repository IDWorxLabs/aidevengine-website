import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00F0D1",
        accent: "#00B8A9",
        slate: "#1A2433",
        muted: "#8B949E",
        surface: "#0D1117",
        panel: "#121A26",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 240, 209, 0.15)",
        "glow-sm": "0 0 20px rgba(0, 240, 209, 0.12)",
        "glow-lg": "0 0 60px rgba(0, 240, 209, 0.2)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0, 240, 209, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 209, 0.03) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0, 240, 209, 0.15), transparent)",
      },
      animation: {
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
