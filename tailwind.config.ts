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
        obsidian: {
          950: "#080A0F",
          900: "#0D0F14",
          800: "#131620",
          700: "#1A1D26",
          600: "#22263A",
          500: "#2E3347",
        },
        violet: {
          primary: "#7B5CF0",
          light: "#A78BFA",
          glow: "#7B5CF033",
        },
        amber: {
          hot: "#F59E0B",
          glow: "#F59E0B22",
        },
        teal: {
          signal: "#2DD4BF",
          glow: "#2DD4BF22",
        },
        crimson: {
          alert: "#EF4444",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        pulse_slow: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        heartbeat: "heartbeat 1.8s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        heartbeat: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "14%": { transform: "scale(1.25)", opacity: "0.9" },
          "28%": { transform: "scale(1)", opacity: "1" },
          "42%": { transform: "scale(1.15)", opacity: "0.85" },
          "70%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        violet: "0 0 24px 0 #7B5CF044",
        amber: "0 0 24px 0 #F59E0B33",
        teal: "0 0 24px 0 #2DD4BF33",
        card: "0 1px 3px 0 #00000044, 0 0 0 1px #ffffff08",
      },
    },
  },
  plugins: [],
};
export default config;
