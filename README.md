# Shiv Shakti Driving School — website

Next.js (App Router) site for **Shiv Shakti Driving School**, Jhalamand Circle, Jodhpur.
Owner / Head Trainer: **Shiv Prakash Gaur**.

The original static site (HTML + CSS + vanilla JS) is kept in `legacy/` for reference.

## Stack

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Plain CSS (`app/globals.css`) carried over from the original design
- `next/font` for Plus Jakarta Sans (self-hosted, no Google Fonts request)
- `next/image` for optimized, responsive photos
- `lucide-react` for interface icons (no emoji glyphs in the UI)

## Structure

```
app/
├─ layout.tsx          → metadata, viewport, font, global CSS
├─ page.tsx            → home page composition + JSON-LD
├─ globals.css         → design system
├─ enhancements.css    → polish, legal pages, status + skeleton styles
├─ icon.svg            → favicon
├─ opengraph-image.tsx → 1200×630 social share image
├─ twitter-image.tsx
├─ robots.ts           → /robots.txt
├─ sitemap.ts          → /sitemap.xml
├─ manifest.ts         → /manifest.webmanifest
├─ loading.tsx         → skeleton while a route loads
├─ error.tsx           → runtime error boundary
├─ global-error.tsx    → fallback if the root layout itself fails
├─ not-found.tsx       → 404 page
├─ terms/              → /terms
├─ privacy/            → /privacy
└─ refund-policy/      → /refund-policy
components/            → header, hero, sections, form, footer, legal shell
lib/
├─ site.ts             → contact details, address, rating, map, site URL
├─ data.ts             → courses, FAQs, reviews, process steps
├─ legal.ts            → terms, privacy and refund policy content
└─ schema.ts           → LocalBusiness / FAQ / WebSite structured data
public/assets/         → hero, owner, poster images
legacy/                → original index.html, styles.css, script.js
```

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run typecheck
```

## Update contact details

Everything (phone, WhatsApp, email, address, hours, rating, map URL) lives in
**`lib/site.ts`**. Change it once and it updates the header, hero, contact cards,
footer, WhatsApp links, metadata and structured data.

The production domain comes from the environment, not the code:

```bash
# .env (copy .env.example)
NEXT_PUBLIC_SITE_URL=https://www.shivshaktidrivingschool.in
```

No trailing slash. `lib/site.ts` falls back to the example domain if the
variable is missing. Restart `npm run dev` after changing it — canonical URLs,
Open Graph tags, sitemap, robots.txt and JSON-LD all use this value.

Fees, course points, FAQs and reviews are in `lib/data.ts`. The FAQ content feeds
both the page and the `FAQPage` schema, so they cannot drift apart.

## SEO included

- Per-page title/description templates, keywords, canonical URL, `en-IN` locale
- Open Graph + Twitter card metadata with a generated 1200×630 image
- JSON-LD `@graph`: `LocalBusiness` + `DrivingSchool` (address, hours, offers,
  aggregate rating, reviews), `WebSite`, and `FAQPage`
- `robots.txt`, `sitemap.xml`, web manifest, SVG favicon, theme color
- Semantic headings (single `h1`), descriptive alt text, lazy-loaded images,
  map iframe title, `lang` attribute, skip link
- Legal pages (`/terms`, `/privacy`, `/refund-policy`) with their own titles,
  descriptions, canonicals and entries in `sitemap.xml`
- Social sharing, 404 page marked `noindex`

To finish SEO setup, add the site to **Google Search Console** (verify via DNS or
HTML tag) and submit `/sitemap.xml`. The verification token has not been added.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, stats, why us, courses, process, about, reviews, enrolment, FAQ, contact |
| `/terms` | Terms & Conditions |
| `/privacy` | Privacy Policy |
| `/refund-policy` | Refund & Cancellation Policy |
| `loading.tsx` | Skeleton shown while a route loads |
| `error.tsx` / `global-error.tsx` | Friendly error screens with retry |
| `not-found.tsx` | Branded 404 with call/WhatsApp actions |

Legal copy is data-driven in **`lib/legal.ts`** — edit the sections there and all
three pages, their table of contents, last-updated date and sitemap dates update
together.

## Notes

- The rating/review numbers are the ones from the original page. Replace them
  with real Google review data if they differ.
- Government RTO test fees are not included in the course prices.
- `prefers-reduced-motion` is respected; content stays visible without JavaScript.
- The enquiry form has no backend: it validates the name and a 10-digit Indian
  mobile number, then opens WhatsApp with a pre-filled message.
