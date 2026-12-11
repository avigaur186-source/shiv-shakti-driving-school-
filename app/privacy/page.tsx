import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacy } from "@/lib/legal";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.description,
  alternates: { canonical: privacy.slug },
  openGraph: {
    type: "article",
    url: privacy.slug,
    title: `${privacy.title} | Shiv Shakti Driving School`,
    description: privacy.description,
    modifiedTime: new Date(privacy.updatedISO).toISOString(),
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

export default function PrivacyPage() {
  return <LegalPage doc={privacy} />;
}
