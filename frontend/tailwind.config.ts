import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#16233a",
        ink: "#1b1f27",
        muted: "#5e6573",
        paper: "#ffffff",
        band: "#f5f1ea",
        rule: "#dcd6cc",
        accent: "#9a7440",
        "footer-secondary": "#c9ceda",
        "footer-muted": "#9aa3b8",
      },
      fontFamily: {
        heading: ["var(--font-sora)", "Noto Sans", "sans-serif"],
        body: ["var(--font-sora)", "Noto Sans", "serif"],
      },
      fontSize: {
        display: ["40px", { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "700" }],
        "display-lg": ["52px", { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "700" }],
        h1: ["34px", { lineHeight: "1.15", letterSpacing: "-0.005em", fontWeight: "700" }],
        "h1-lg": ["41px", { lineHeight: "1.15", letterSpacing: "-0.005em", fontWeight: "700" }],
        h2: ["28px", { lineHeight: "1.2", fontWeight: "700" }],
        "h2-lg": ["33px", { lineHeight: "1.2", fontWeight: "700" }],
        h3: ["20px", { lineHeight: "1.3", fontWeight: "700" }],
        "h3-lg": ["22px", { lineHeight: "1.3", fontWeight: "700" }],
        lead: ["19px", { lineHeight: "1.5", fontWeight: "400" }],
        "lead-lg": ["21px", { lineHeight: "1.5", fontWeight: "400" }],
        body: ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-lg": ["17px", { lineHeight: "1.6", fontWeight: "400" }],
        label: ["13px", { lineHeight: "1.4", letterSpacing: "0.08em", fontWeight: "600" }],
        caption: ["14px", { lineHeight: "1.5", fontWeight: "400" }],
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        btn: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
