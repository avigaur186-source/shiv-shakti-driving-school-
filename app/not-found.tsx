import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { StatusPage } from "@/components/status-page";
import { site, telLink, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell>
      <StatusPage
        code="404"
        title="This page took a wrong turn"
        actions={
          <>
            <Link href="/" className="btn btn--primary">
              Back to home
            </Link>
            <a href={telLink} className="btn btn--ghost">
              Call {site.phoneDisplay}
            </a>
            <a
              href={waLink("Namaste! Mujhe driving course ki details chahiye.")}
              className="btn btn--dark"
              target="_blank"
              rel="noopener"
            >
              WhatsApp us
            </a>
          </>
        }
      >
        <p>
          The page you were looking for does not exist or has moved. Head back
          to {site.name} to see courses, fees and timings, or call us and we
          will guide you.
        </p>
        <p className="status__links">
          <Link href="/terms">Terms</Link>
          <span aria-hidden="true">·</span>
          <Link href="/privacy">Privacy Policy</Link>
          <span aria-hidden="true">·</span>
          <Link href="/refund-policy">Refund Policy</Link>
        </p>
      </StatusPage>
    </SiteShell>
  );
}
