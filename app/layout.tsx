import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";
import "./enhancements.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// Nonce-based CSP (see proxy.ts) requires server rendering on every request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Shiv Shakti Driving School — Car & Bike Training, Jhalamand Circle Jodhpur",
    template: "%s | Shiv Shakti Driving School Jodhpur",
  },
  description: site.seoDescription,
  applicationName: site.name,
  authors: [{ name: site.owner, url: site.url }],
  creator: site.owner,
  publisher: site.name,
  category: "Driving school",
  keywords: [
    "driving school Jodhpur",
    "driving school Jhalamand Circle",
    "car driving classes Jodhpur",
    "two wheeler training Jodhpur",
    "bike driving school Jodhpur",
    "learn car driving Jodhpur",
    "driving licence assistance Jodhpur",
    "RTO driving test Jodhpur",
    "female driving trainer Jodhpur",
    "Shiv Shakti Driving School",
    "Shiv Prakash Gaur driving school",
  ],
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "Shiv Shakti Driving School, Jodhpur",
    description:
      "Learn to drive with confidence at Jhalamand Circle, Jodhpur. Free trial class, flexible timings, full RTO licence support.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shiv Shakti Driving School — Car & Bike Training, Jodhpur",
    description:
      "Dual-control cars, women trainers, doorstep pickup and complete RTO licence assistance at Jhalamand Circle, Jodhpur. Book a free trial class.",
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  appleWebApp: {
    capable: true,
    title: site.shortName,
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1b2b",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <head>
        <link rel="preconnect" href="https://maps.googleapis.com" />
        <link rel="preconnect" href="https://maps.gstatic.com" />
      </head>
      <body>{children}</body>
    </html>
  );
}
