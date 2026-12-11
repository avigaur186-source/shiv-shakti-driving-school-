import { headers } from "next/headers";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Courses } from "@/components/courses";
import { Enroll } from "@/components/enroll";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Reviews } from "@/components/reviews";
import { SiteShell } from "@/components/site-shell";
import { StatsBar } from "@/components/stats-bar";
import { WhyUs } from "@/components/why-us";
import { buildJsonLd } from "@/lib/schema";

export default async function HomePage() {
  const jsonLd = buildJsonLd();
  // The CSP is nonce-based (see proxy.ts), so hand the nonce to inline scripts.
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <noscript>
        <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <a className="skip" href="#main">
        Skip to content
      </a>

      <SiteShell>
        <main id="main">
          <Hero />
          <StatsBar />
          <WhyUs />
          <Courses />
          <Process />
          <About />
          <Reviews />
          <Enroll />
          <Faq />
          <Contact />
        </main>
      </SiteShell>
    </>
  );
}
