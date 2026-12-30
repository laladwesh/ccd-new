import type { Metadata } from "next";
import { sourceSerif, plexSans } from "./fonts";
import { sora } from "./fonts-d";
import { withBase } from "../lib/basePath";
import "./globals.css";

const SITE_DESCRIPTION =
  "Centre for Career Development (CCD), Indian Institute of Technology Guwahati — the Institute's placement cell for campus recruitment and internships.";

export const metadata: Metadata = {
  title: {
    default: "Centre for Career Development — IIT Guwahati",
    template: "%s — Centre for Career Development, IIT Guwahati",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Centre for Career Development, IIT Guwahati",
  icons: {
    icon: withBase("/favicon.ico"),
    shortcut: withBase("/favicon.ico"),
  },
  openGraph: {
    type: "website",
    siteName: "Centre for Career Development, IIT Guwahati",
    title: "Centre for Career Development — IIT Guwahati",
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Centre for Career Development — IIT Guwahati",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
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
