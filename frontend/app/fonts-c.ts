import localFont from "next/font/local";

// Candidate C — Fraunces (headings) + Work Sans (body/interface/tables/labels).
// Self-hosted woff2, both OFL-licensed, downloaded from Google Fonts' gstatic
// distribution of the official projects. Replaces Newsreader + Public Sans
// 2026-12-29, per direct instruction (the previous pairing read as too plain/
// cheap once seen live). Neither is Inter/Roboto/Arial/a system font.
export const fraunces = localFont({
  src: "../fonts/Fraunces-600-latin.woff2",
  weight: "600",
  style: "normal",
  variable: "--font-fraunces",
  display: "swap",
});

export const workSans = localFont({
  src: "../fonts/WorkSans-latin-variable.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-work-sans",
  display: "swap",
});
