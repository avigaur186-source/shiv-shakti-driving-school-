"use client";

import { site } from "@/lib/site";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-IN">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "24px",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
          color: "#0b1b2b",
          background:
            "radial-gradient(700px 400px at 50% -10%, #fff3e6, transparent 65%), #f6f8fb",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 560 }}>
          <p
            style={{
              margin: 0,
              fontSize: "0.8rem",
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#ff7a00",
            }}
          >
            {site.name}
          </p>
          <h1
            style={{
              margin: "10px 0 12px",
              fontSize: "clamp(1.7rem, 4vw, 2.4rem)",
              letterSpacing: "-0.02em",
            }}
          >
            The site hit a snag
          </h1>
          <p style={{ margin: "0 0 24px", color: "#5b6b7c", lineHeight: 1.65 }}>
            Something failed before the page could load. Please try again — if
            it keeps happening, call us on {site.phoneDisplay}.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={reset}
              style={{
                border: 0,
                cursor: "pointer",
                padding: "13px 24px",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: "0.95rem",
                color: "#fff",
                background: "#ff7a00",
              }}
            >
              Try again
            </button>
            <a
              href="/"
              style={{
                padding: "13px 24px",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: "0.95rem",
                color: "#0b1b2b",
                background: "#fff",
                border: "1.5px solid #e3e9f0",
                textDecoration: "none",
              }}
            >
              Back to home
            </a>
          </div>
          {error.digest ? (
            <p style={{ marginTop: 20, fontSize: "0.78rem", color: "#8497a8" }}>
              Reference: {error.digest}
            </p>
          ) : null}
        </div>
      </body>
    </html>
  );
}
