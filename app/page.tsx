import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import StructuredData from "@/components/StructuredData";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

// Canonical, Open Graph and JSON-LD are set per route (not in the root
// layout) so future routes and 404s don't inherit the homepage identity.
// Relative URLs resolve against metadataBase. The Open Graph image comes
// from app/opengraph-image.tsx (file convention), so it's not set here.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Fatima Anani",
    locale: "en_US",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    firstName: "Fatima",
    lastName: "Anani",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function Page() {
  return (
    <>
      <StructuredData />
      <HomePage />
    </>
  );
}
