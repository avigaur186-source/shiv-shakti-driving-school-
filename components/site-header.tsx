"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const navLinks = [
  { href: "/#why", label: "Why Us" },
  { href: "/#courses", label: "Courses" },
  { href: "/#process", label: "How It Works" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Keep the page behind the mobile menu from scrolling.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar__in">
          <span>
            <strong>Admissions open</strong> — new batch every Monday
          </span>
          <span className="topbar__right">
            <span className="dot-live" aria-hidden="true" />
            <span>{site.hours}</span>
          </span>
        </div>
      </div>

      <header className={`nav${scrolled ? " is-scrolled" : ""}`} id="nav">
        <div className="wrap nav__in">
          <a
            href="/"
            className="brand"
            aria-label="Shiv Shakti Driving School home"
          >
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

          <nav
            className={`nav__links${open ? " is-open" : ""}`}
            id="navLinks"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a
              href="/#enroll"
              className="btn btn--primary btn--sm nav__cta"
              onClick={() => setOpen(false)}
            >
              Book Free Trial
            </a>
          </nav>

          <button
            type="button"
            className="nav__toggle"
            id="navToggle"
            aria-expanded={open}
            aria-controls="navLinks"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
}
