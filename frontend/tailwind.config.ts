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
        heading: ["var(--font-newsreader)", "Georgia", "serif"],
        body: ["var(--font-public-sans)", "Noto Sans", "serif"],
      },
      fontSize: {
        display: ["40px", { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "600" }],
        "display-lg": ["52px", { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "600" }],
        h1: ["34px", { lineHeight: "1.15", letterSpacing: "-0.005em", fontWeight: "600" }],
        "h1-lg": ["41px", { lineHeight: "1.15", letterSpacing: "-0.005em", fontWeight: "600" }],
        h2: ["28px", { lineHeight: "1.2", fontWeight: "600" }],
        "h2-lg": ["33px", { lineHeight: "1.2", fontWeight: "600" }],
        h3: ["20px", { lineHeight: "1.3", fontWeight: "600" }],
        "h3-lg": ["22px", { lineHeight: "1.3", fontWeight: "600" }],
        lead: ["19px", { lineHeight: "1.5", fontWeight: "400" }],
        "lead-lg": ["21px", { lineHeight: "1.5", fontWeight: "400" }],
        body: ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-lg": ["17px", { lineHeight: "1.6", fontWeight: "400" }],
        label: ["13px", { lineHeight: "1.4", letterSpacing: "0.08em", fontWeight: "600" }],
        caption: ["14px", { lineHeight: "1.5", fontWeight: "400" }],
      },
      spacing: {
        "8": "8px",
        "16": "16px",
        "24": "24px",
        "32": "32px",
        "48": "48px",
        "64": "64px",
        "96": "96px",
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
