import Link from "next/link";
import { Brand } from "@/components/brand";
import { mailLink, site, telLink } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <div className="footer__brand">
          <Brand light href="/" />
          <p>
            Car and two-wheeler driving training with complete RTO licence
            assistance at Jhalamand Circle, Jodhpur. Owner: Shiv Prakash Gaur.
          </p>
        </div>

        <div className="footer__col">
          <h3>Courses</h3>
          <a href="/#courses">Car Driving — LMV</a>
          <a href="/#courses">Two-Wheeler</a>
          <a href="/#courses">Refresher Course</a>
          <a href="/#courses">Licence Assistance</a>
        </div>

        <div className="footer__col">
          <h3>School</h3>
          <a href="/#why">Why choose us</a>
          <a href="/#process">How it works</a>
          <a href="/#reviews">Reviews</a>
          <a href="/#faq">FAQ</a>
          <a href="/#enroll">Book a free trial</a>
        </div>

        <div className="footer__col">
          <h3>Contact</h3>
          <p>{site.address.full}</p>
          <a href={telLink}>{site.phoneDisplay}</a>
          <a href={mailLink}>{site.email}</a>
          <span className="footer__hours">{site.hours}</span>
        </div>
      </div>

      <div className="wrap footer__bar">
        <span>
          © {year} {site.name}, Jodhpur. All rights reserved.
        </span>
        <nav className="footer__legal" aria-label="Legal">
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/refund-policy">Refund Policy</Link>
          <a href="#">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
