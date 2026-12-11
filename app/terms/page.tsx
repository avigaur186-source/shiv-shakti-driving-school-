import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { terms } from "@/lib/legal";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.description,
  alternates: { canonical: terms.slug },
  openGraph: {
    type: "article",
    url: terms.slug,
    title: `${terms.title} | Shiv Shakti Driving School`,
    description: terms.description,
    modifiedTime: new Date(terms.updatedISO).toISOString(),
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Shiv Shakti Driving School, Jhalamand Circle, Jodhpur",
      },
    ],
  },
};

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
