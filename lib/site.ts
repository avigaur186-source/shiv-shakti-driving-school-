const FALLBACK_URL = "https://www.shivshaktidrivingschool.in";

/** Production origin, configurable through `.env` (no trailing slash). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_URL
).replace(/\/+$/, "");

export const site = {
  name: "Shiv Shakti Driving School",
  shortName: "Shiv Shakti",
  owner: "Shiv Prakash Gaur",
  tagline: "Car & Bike Training in Jodhpur",
  url: siteUrl,
  locale: "en_IN",
  description:
    "Shiv Shakti Driving School, Jhalamand Circle, Jodhpur. Learn car and two-wheeler driving with owner Shiv Prakash Gaur and team. Dual-control cars, women trainers, doorstep pickup and complete RTO licence assistance. Book a free trial class.",
  /** Kept within 160 characters so search results are not truncated. */
  seoDescription:
    "Driving school in Jodhpur near Jhalamand Circle — car and two-wheeler training with dual-control cars, women trainers and full RTO licence help.",
  /** Bump when the home page copy changes; used as <lastmod> in the sitemap. */
  contentUpdated: "2026-12-11",
  phoneDisplay: "+91 98285 94160",
  phoneRaw: "+919828594160",
  whatsapp: "919828594160",
  email: "info@shivshaktidrivingschool.in",
  address: {
    street: "Jhalamand Circle, New Pali Road",
    locality: "Jodhpur",
    region: "Rajasthan",
    postalCode: "342008",
    country: "IN",
    full: "Jhalamand Circle, New Pali Road, Jodhpur, Rajasthan 342008",
  },
  hours: "Mon – Sun · 7:00 AM – 7:00 PM",
  openingHours: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "07:00",
    closes: "19:00",
  },
  rating: {
    value: 4.9,
    count: 320,
  },
  mapQuery: "Jhalamand Circle, Jodhpur, Rajasthan",
  mapEmbed:
    "https://www.google.com/maps?q=Jhalamand%20Circle%2C%20Jodhpur%2C%20Rajasthan&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Jhalamand+Circle+Jodhpur+Rajasthan",
  areasServed: [
    "Jhalamand",
    "Mandore",
    "Shastri Nagar",
    "Pali Road",
    "Jodhpur",
  ],
} as const;

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${site.phoneRaw}`;
export const mailLink = `mailto:${site.email}`;
