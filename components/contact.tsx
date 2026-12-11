import {
  Clock,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import Image from "next/image";
import { mailLink, site, telLink, waLink } from "@/lib/site";

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="kicker">Visit us</span>
          <h2>Find Shiv Shakti Driving School</h2>
          <p>
            We are right at Jhalamand Circle — easy to reach from Mandore Road,
            Pali Road and Shastri Nagar.
          </p>
        </header>

        <div className="contact">
          <div className="contact__cards reveal">
            <div className="info">
              <span className="info__ico" aria-hidden="true">
                <MapPin size={19} strokeWidth={2} />
              </span>
              <div>
                <h3>Address</h3>
                <p>{site.address.full}</p>
              </div>
            </div>
            <div className="info">
              <span className="info__ico" aria-hidden="true">
                <Phone size={19} strokeWidth={2} />
              </span>
              <div>
                <h3>Call / WhatsApp</h3>
                <p>
                  <a href={telLink}>{site.phoneDisplay}</a>
                </p>
              </div>
            </div>
            <div className="info">
              <span className="info__ico" aria-hidden="true">
                <Clock size={19} strokeWidth={2} />
              </span>
              <div>
                <h3>Office hours</h3>
                <p>{site.hours}</p>
              </div>
            </div>
            <div className="info">
              <span className="info__ico" aria-hidden="true">
                <Mail size={19} strokeWidth={2} />
              </span>
              <div>
                <h3>Email</h3>
                <p>
                  <a href={mailLink}>{site.email}</a>
                </p>
              </div>
            </div>
            <a
              href={waLink("Namaste! Driving school ki location confirm karni hai.")}
              className="btn btn--primary btn--full"
              target="_blank"
              rel="noopener"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Get directions on WhatsApp
            </a>
          </div>

          <div className="map reveal">
            <iframe
              title={`Map showing ${site.name} near Jhalamand Circle, Jodhpur`}
              src={site.mapEmbed}
              width={600}
              height={450}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className="map__link"
              href={site.mapLink}
              target="_blank"
              rel="noopener"
            >
              Open in Google Maps
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="poster reveal">
          <a
            className="poster__link"
            href="/assets/source-poster.png"
            download="Shiv-Shakti-Driving-School-Poster.png"
          >
            <Image
              src="/assets/poster.jpg"
              alt="Shiv Shakti Driving School poster: Shiv Prakash Gaur beside the training car, with the courses, features and admission number written in Hindi"
              width={1400}
              height={933}
              quality={70}
              sizes="(max-width: 900px) 100vw, 880px"
            />
          </a>
          <figcaption className="poster__cap">
            <p className="poster__text">
              <strong>Our school card</strong>
              <span>
                Save it or share it with a friend who wants to learn driving.
              </span>
            </p>
            <div className="poster__actions">
              <a
                className="btn btn--dark btn--sm"
                href="/assets/source-poster.png"
                download="Shiv-Shakti-Driving-School-Poster.png"
              >
                <Download size={16} aria-hidden="true" />
                Download poster
              </a>
              <a
                href={waLink(
                  "Namaste! Mujhe Shiv Shakti Driving School ki poster aur details chahiye.",
                )}
                className="btn btn--ghost btn--sm"
                target="_blank"
                rel="noopener"
              >
                <Share2 size={16} aria-hidden="true" />
                Share on WhatsApp
              </a>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
