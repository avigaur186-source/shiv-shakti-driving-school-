"use client";

import { useEffect } from "react";
import { site, telLink } from "@/lib/site";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="status" id="main">
      <div className="wrap status__in">
        <span className="status__code" aria-hidden="true">
          Oops
        </span>
        <h1>Something went wrong on this page</h1>
        <p className="lead">
          The page could not load properly. You can try again, or reach{" "}
          {site.name} directly — we are happy to help with your enquiry.
        </p>
        <div className="status__actions">
          <button type="button" className="btn btn--primary" onClick={reset}>
            Try again
          </button>
          <a href="/" className="btn btn--ghost">
            Back to home
          </a>
          <a href={telLink} className="btn btn--dark">
            Call {site.phoneDisplay}
          </a>
        </div>
        {error.digest ? (
          <p className="status__meta">Reference: {error.digest}</p>
        ) : null}
      </div>
    </main>
  );
}
