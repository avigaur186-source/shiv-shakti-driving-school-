import { Phone } from "lucide-react";
import { telLink, waLink } from "@/lib/site";

export function MobileActions() {
  return (
    <>
      <div className="mobilebar">
        <a href={telLink} className="mobilebar__btn mobilebar__btn--call">
          <Phone size={16} aria-hidden="true" /> Call now
        </a>
        <a href="/#enroll" className="mobilebar__btn mobilebar__btn--book">
          Book free trial
        </a>
      </div>

      <a
        href={waLink("Namaste! Mujhe driving class join karni hai.")}
        className="fab"
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .1-1.7-.1a12 12 0 0 1-4.4-2.7 10 10 0 0 1-2-3.1c-.2-.6-.2-1.1 0-1.6.1-.3.5-.9.7-1.1.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.5.9 1.6 2 2.6 2.4.3.1.5.1.7-.1l.7-.8c.2-.2.3-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.6 0 1Z"
          />
        </svg>
      </a>
    </>
  );
}
