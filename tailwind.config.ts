import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#0f1117",
          raised: "#161824",
          overlay: "#1c1f2e",
          border: "#2a2d3e",
        },
        accent: {
          DEFAULT: "#6366f1",
          hover: "#818cf8",
        },
        risk: {
          low: "#22c55e",
          medium: "#f59e0b",
          high: "#ef4444",
        },
        sentiment: {
          bullish: "#22c55e",
          bearish: "#ef4444",
          neutral: "#94a3b8",
        },
        trend: {
          rising: "#ef4444",
          stable: "#94a3b8",
          falling: "#22c55e",
        },
        plan: {
          DEFAULT: "#6366f1",
          light: "#818cf8",
          muted: "#4f46e5",
        },
      },
    },
  },
  plugins: [],
};

export default config;
