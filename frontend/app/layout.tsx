import type { Metadata } from "next";
import { sourceSerif, plexSans } from "./fonts";
import { sora } from "./fonts-d";
import "./globals.css";

export const metadata: Metadata = {
  title: "Centre for Career Development — IIT Guwahati",
  description:
    "Centre for Career Development (CCD), Indian Institute of Technology Guwahati — the Institute's placement cell.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${plexSans.variable} ${sora.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
