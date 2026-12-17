import type { Metadata } from "next";
import {
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

import {
  Space_Grotesk,
  Manrope,
  IBM_Plex_Mono,
} from "next/font/google";

import GlobalSparkleTrail from "@/components/GlobalSparkleTrail";
import ScrollToTopOnRefresh from "@/components/ScrollToTopOnRefresh";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
      >
        <ScrollToTopOnRefresh />
        <GlobalSparkleTrail />

        {children}
      </body>
    </html>
  );
} 