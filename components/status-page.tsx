import type { ReactNode } from "react";

type StatusPageProps = {
  code: string;
  title: string;
  children: ReactNode;
  actions: ReactNode;
  meta?: ReactNode;
};

/** Shared layout for the 404 and error pages. */
export function StatusPage({ code, title, children, actions, meta }: StatusPageProps) {
  return (
    <main className="status" id="main">
      <div className="wrap status__in">
        <span className="status__code" aria-hidden="true">
          {code}
        </span>
        <h1>{title}</h1>
        <div className="status__text">{children}</div>
        <div className="status__actions">{actions}</div>
        {meta ? <p className="status__meta">{meta}</p> : null}
      </div>
    </main>
  );
}
