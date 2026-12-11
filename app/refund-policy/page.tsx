import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { refund } from "@/lib/legal";

export const metadata: Metadata = {
  title: refund.title,
  description: refund.description,
  alternates: { canonical: refund.slug },
  openGraph: {
    type: "article",
    url: refund.slug,
    title: `${refund.title} | Shiv Shakti Driving School`,
    description: refund.description,
    modifiedTime: new Date(refund.updatedISO).toISOString(),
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

export default function RefundPolicyPage() {
  return <LegalPage doc={refund} />;
}
