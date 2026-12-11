import type { MetadataRoute } from "next";
import { legalDocs } from "@/lib/legal";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap[number] = {
    url: site.url,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
    alternates: {
      languages: {
        "en-IN": site.url,
      },
    },
  };

  const legal: MetadataRoute.Sitemap = legalDocs.map((doc) => ({
    url: `${site.url}${doc.slug}`,
    lastModified: new Date(doc.updatedISO),
    changeFrequency: "yearly",
    priority: 0.4,
  }));

  return [home, ...legal];
}
