import { Check, MapPin, Star, Target } from "lucide-react";
import Image from "next/image";
import { site, waLink } from "@/lib/site";

const stars = [0, 1, 2, 3, 4];

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero__in">
        <div className="hero__copy reveal">
          <span className="pill">
            <MapPin size={15} aria-hidden="true" /> Driving school in Jodhpur ·
            Jhalamand Circle
          </span>
          <h1>
            Learn to drive with <em>confidence</em> in Jodhpur — not fear.
          </h1>
          <p className="lead">
            Professional car &amp; two-wheeler training at our driving school in
            Jodhpur, taught personally by <strong>Shiv Prakash Gaur</strong> and
            his team. Dual-control cars, patient trainers, flexible timings and
            complete RTO licence help — from learner&apos;s licence to permanent.
          </p>

          <div className="hero__cta">
            <a href="#enroll" className="btn btn--primary">
              Book a free trial class
            </a>
            <a
              href={waLink("Namaste! Mujhe driving class ke bare me jaankari chahiye.")}
              className="btn btn--ghost"
              target="_blank"
              rel="noopener"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .1-1.7-.1a12 12 0 0 1-4.4-2.7 10 10 0 0 1-2-3.1c-.2-.6-.2-1.1 0-1.6.1-.3.5-.9.7-1.1.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.5.9 1.6 2 2.6 2.4.3.1.5.1.7-.1l.7-.8c.2-.2.3-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.6 0 1Z"
                />
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          <ul className="trust">
            <li>
              <span className="tick" aria-hidden="true">
                <Check size={11} strokeWidth={3} />
              </span>{" "}
              15+ years experience
            </li>
            <li>
              <span className="tick" aria-hidden="true">
                <Check size={11} strokeWidth={3} />
              </span>{" "}
              5,000+ learners trained
            </li>
            <li>
              <span className="tick" aria-hidden="true">
                <Check size={11} strokeWidth={3} />
              </span>{" "}
              RTO licence assistance
            </li>
          </ul>
        </div>

        <div className="hero__media reveal">
          <div className="hero__img">
            <Image
              src="/assets/hero.jpg"
              alt="Shiv Prakash Gaur standing with folded arms beside a white training car with a red L board on the roof"
              width={760}
              height={917}
              preload
              fetchPriority="high"
              quality={70}
              sizes="(max-width: 900px) 100vw, (max-width: 1180px) 44vw, 520px"
            />
          </div>
          <div className="floatcard floatcard--rating">
            <div className="stars" aria-hidden="true">
              {stars.map((star) => (
                <Star key={star} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <strong>{site.rating.value} / 5</strong>
            <span>from {site.rating.count}+ local reviews</span>
          </div>
          <div className="floatcard floatcard--batch">
            <span className="floatcard__ico" aria-hidden="true">
              <Target size={22} />
            </span>
            <div>
              <strong>Next batch: Monday</strong>
              <span>Only 6 slots per batch</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
