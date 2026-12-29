import localFont from "next/font/local";

// Candidate B — Newsreader (headings) + Public Sans (body/interface/tables/labels).
// Self-hosted woff2, both OFL-licensed, downloaded from Google Fonts' gstatic
// distribution of the official projects. Source + license recorded in
// REPORT.md and frontend/fonts/src/. Neither is Inter/Roboto/Arial/a system font.
export const newsreader = localFont({
  src: "../fonts/Newsreader-600-latin.woff2",
  weight: "600",
  style: "normal",
  variable: "--font-newsreader",
  display: "swap",
});

export const publicSans = localFont({
  src: "../fonts/PublicSans-latin-variable.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-public-sans",
  display: "swap",
});
