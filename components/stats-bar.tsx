"use client";

import { useEffect, useRef } from "react";

const stats = [
  { value: 15, suffix: "+", label: "Years teaching in Jodhpur" },
  { value: 5000, suffix: "+", label: "Learners trained" },
  { value: 98, suffix: "%", label: "Clear licence in first try" },
  { value: 7, suffix: "", label: "Days a week · 7 AM – 7 PM" },
];

function format(value: number) {
  return value >= 1000 ? value.toLocaleString("en-IN") : String(value);
}

export function StatsBar() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = ref.current;
    if (!section || !("IntersectionObserver" in window)) return;

    // Write straight to the DOM: a state update per frame would re-render the
    // whole section 60 times a second and block the main thread.
    const counters = Array.from(
      section.querySelectorAll<HTMLElement>("[data-count]"),
    );

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          counters.forEach((el) => {
            const target = Number(el.dataset.count ?? 0);
            el.textContent = format(Math.round(target * eased));
          });
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="stats" aria-label="School in numbers" ref={ref}>
      <div className="wrap stats__in">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>
              <span data-count={stat.value}>{format(stat.value)}</span>
              {stat.suffix}
            </strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
