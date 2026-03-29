import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: {
          DEFAULT: "var(--color-surface)",
          raised: "var(--color-surface)", // cards use surface
          overlay: "var(--color-surface-overlay)",
          border: "var(--color-border)",
        },
        accent: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
        },
        risk: {
          low: "var(--color-success)",
          medium: "var(--color-warning)",
          high: "var(--color-caution)",
        },
        sentiment: {
          bullish: "var(--color-success)",
          bearish: "var(--color-caution)",
          neutral: "var(--color-text-muted)",
        },
        trend: {
          rising: "var(--color-caution)",
          stable: "var(--color-text-muted)",
          falling: "var(--color-success)",
        },
        plan: {
          DEFAULT: "var(--color-primary)",
          light: "var(--color-primary-hover)",
          muted: "var(--color-primary)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
        tile: "12px",
        btn: "10px",
        tag: "6px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0, 0, 0, 0.04)",
        "card-hover": "0 2px 8px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
