import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: "#070B14",
        surface: "#0D1321",
        elevated: "#131B2E",
        "border-subtle": "rgba(148, 163, 184, 0.14)",
        "border-strong": "rgba(148, 163, 184, 0.24)",
        accent: {
          DEFAULT: "#38BDF8", // Sky 400
          hover: "#0EA5E9",   // Sky 500
          muted: "#0284C7",   // Sky 600
          teal: "#2DD4BF",    // Slate-Teal
          emerald: "#34D399", // Emerald status
        },
        cyber: {
          background: "#070B14",
          navy: "#0D1321",
          card: "#0D1321",
          surface: "#131B2E",
          border: "rgba(148, 163, 184, 0.14)",
          cyan: "#38BDF8",
          "cyan-dim": "#0284C7",
          "cyan-glow": "#38BDF8",
          muted: "#94A3B8",
        },
        slate: {
          950: "#070B14",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        "subtle-card": "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
        "subtle-glow": "0 0 20px -5px rgba(56, 189, 248, 0.15)",
        "border-glow": "0 0 0 1px rgba(56, 189, 248, 0.3), 0 8px 20px -4px rgba(56, 189, 248, 0.12)",
      },
      backgroundImage: {
        "subtle-grid":
          "radial-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
