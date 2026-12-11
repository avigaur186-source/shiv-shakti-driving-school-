import type { MetadataRoute } from "next";
import { legalDocs } from "@/lib/legal";
import { site } from "@/lib/site";

/**
 * Home page images are listed in the sitemap so they can appear in Google
 * Images for searches like "driving school Jodhpur".
 */
const homeImages = [
  `${site.url}/assets/poster-full.jpg`,
  `${site.url}/assets/hero.jpg`,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap[number] = {
    url: site.url,
    lastModified: new Date(site.contentUpdated),
    changeFrequency: "weekly",
    priority: 1,
    images: homeImages,
  };

  const legal: MetadataRoute.Sitemap = legalDocs.map((doc) => ({
    url: `${site.url}${doc.slug}`,
    lastModified: new Date(doc.updatedISO),
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [home, ...legal];
}
