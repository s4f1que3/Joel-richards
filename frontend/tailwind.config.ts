import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#059669",
        "primary-dark": "#047857",
        accent: "#38BDF8",
        "accent-dark": "#0284C7",
        "accent-soft": "#E0F2FE",
        surface: "#F3FBF8",
        "border-color": "#E2E8F0",
        "text-primary": "#0F172A",
        "text-secondary": "#475569",
        ink: "#0B0B0D",
        "ink-light": "#19191D",
        flame: "#FF751F",
        "flame-dark": "#E5621A",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
