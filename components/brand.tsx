type BrandProps = {
  light?: boolean;
  href?: string;
};

export function Brand({ light = false, href = "#home" }: BrandProps) {
  return (
    <a href={href} className={`brand${light ? " brand--light" : ""}`}>
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 100 100" width="26" height="26">
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="11"
          />
          <circle cx="50" cy="50" r="7" fill="currentColor" />
        </svg>
      </span>
      <span className="brand__txt">
        <strong>Shiv Shakti</strong>
        <small>Driving School · Jodhpur</small>
      </span>
    </a>
  );
}
