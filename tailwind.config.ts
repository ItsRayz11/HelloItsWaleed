import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#ffffff",
        surface: "#fafafa",
        ink: "#0a0a0a",
        "ink-secondary": "#52525b",
        muted: "#8a8a92",
        border: "#e7e7ea",
        "border-strong": "#d4d4d8",
        accent: {
          DEFAULT: "#a9822f",
          light: "#c9a24f",
          dark: "#7d611f",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero-mobile": ["2.75rem", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "hero-desktop": ["5.5rem", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "section-mobile": ["2.25rem", { lineHeight: "1.12", letterSpacing: "-0.015em" }],
        "section-desktop": ["3.25rem", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        content: "1280px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
