export default function Loading() {
  return (
    <div
      className="load"
      role="status"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">Loading page…</span>
      <div className="load__bar" aria-hidden="true" />
      <div className="wrap load__wrap" aria-hidden="true">
        <div className="load__col">
          <div className="sk sk--pill" />
          <div className="sk sk--h1" />
          <div className="sk sk--h1 short" />
          <div className="sk sk--line" />
          <div className="sk sk--line short" />
          <div className="load__ctas">
            <div className="sk sk--cta" />
            <div className="sk sk--cta ghost" />
          </div>
          <div className="load__stats">
            <div className="sk sk--stat" />
            <div className="sk sk--stat" />
            <div className="sk sk--stat" />
          </div>
        </div>
        <div className="sk sk--media" />
      </div>
    </div>
  );
}
