import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { legalDocs, type LegalDoc } from "@/lib/legal";
import { site, telLink } from "@/lib/site";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const others = legalDocs.filter((item) => item.slug !== doc.slug);

  return (
    <SiteShell>
      <main id="main">
        <section className="page-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{doc.navLabel}</span>
            </nav>
            <span className="kicker">Legal</span>
            <h1>{doc.title}</h1>
            <p className="lead">{doc.description}</p>
            <p className="page-hero__meta">
              <span aria-hidden="true">●</span> Last updated {doc.updated}
            </p>
          </div>
        </section>

        <section className="section section--tint">
          <div className="wrap legal">
            <aside className="legal__toc" aria-label="On this page">
              <h2>On this page</h2>
              <ol>
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.title}</a>
                  </li>
                ))}
              </ol>
              <div className="legal__contact">
                <strong>Questions?</strong>
                <p>
                  Call or WhatsApp{" "}
                  <a href={telLink}>{site.phoneDisplay}</a> — we are happy to
                  explain anything.
                </p>
              </div>
            </aside>

            <article className="legal__body">
              <p className="legal__intro">{doc.intro}</p>

              {doc.sections.map((section, index) => (
                <section key={section.id} id={section.id}>
                  <h2>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.list ? (
                    <ul>
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <div className="legal__cross">
                <span>Also read</span>
                {others.map((item) => (
                  <Link key={item.slug} href={item.slug} className="chip">
                    {item.title} <span aria-hidden="true">→</span>
                  </Link>
                ))}
                <Link href="/" className="chip">
                  Back to home <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
