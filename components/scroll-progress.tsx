"use client";

import { useEffect, useRef } from "react";

/** Thin orange bar at the very top showing reading progress. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;
    let max = 0;

    // Reading scrollHeight forces a layout, so measure it only when the page
    // can actually have changed height, never inside the scroll handler.
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight;
    };

    const paint = () => {
      frame = 0;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const requestPaint = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const onResize = () => {
      measure();
      requestPaint();
    };

    measure();
    paint();
    window.addEventListener("scroll", requestPaint, { passive: true });
    window.addEventListener("resize", onResize);

    const resizeObserver =
      "ResizeObserver" in window
        ? new ResizeObserver(onResize)
        : null;
    if (resizeObserver) resizeObserver.observe(document.body);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div className="progress" aria-hidden="true">
      <div className="progress__bar" ref={barRef} />
    </div>
  );
}
