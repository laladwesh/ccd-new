import localFont from "next/font/local";

// Candidate E — Sora used for both headings and body (one confident sans,
// no serif), replacing Playfair Display + Sora 2026-12-29 per direct
// instruction (the Playfair Display heading didn't land; Sora for body was
// approved, so it now covers headings too, at a bolder weight for
// distinction). Self-hosted woff2, OFL-licensed. Not Inter/Roboto/Arial/a
// system font.
export const sora = localFont({
  src: "../fonts/Sora-latin-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-sora",
  display: "swap",
});
