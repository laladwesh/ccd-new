import localFont from "next/font/local";

// Source Serif 4 — headings (display, h1, h2) only, weight 600 only.
// Self-hosted woff2, downloaded from Google Fonts' gstatic distribution of the
// official OFL-licensed Source Serif 4 project (Adobe / Frank Grießhammer).
// Source + license recorded in REPORT.md and frontend/fonts/src/.
export const sourceSerif = localFont({
  src: "../fonts/SourceSerif4-600-latin.woff2",
  weight: "600",
  style: "normal",
  variable: "--font-source-serif",
  display: "swap",
});

// IBM Plex Sans — body, interface, tables, labels (h3, lead, body, label, caption).
// Self-hosted woff2 (variable font, weight axis), downloaded from Google Fonts'
// gstatic distribution of the official OFL-licensed IBM Plex project (IBM).
// Source + license recorded in REPORT.md and frontend/fonts/src/.
export const plexSans = localFont({
  src: "../fonts/IBMPlexSans-latin-variable.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-plex-sans",
  display: "swap",
});
