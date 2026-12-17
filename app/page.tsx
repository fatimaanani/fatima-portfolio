import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

// Canonical is set per route (not in the root layout) so future routes
// don't inherit the homepage canonical. Resolved against metadataBase.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return <HomePage />;
}
