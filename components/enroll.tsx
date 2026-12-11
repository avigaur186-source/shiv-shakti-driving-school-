import { EnrollForm } from "@/components/enroll-form";
import { site, telLink } from "@/lib/site";

export function Enroll() {
  return (
    <section className="section" id="enroll">
      <div className="wrap enroll">
        <div className="enroll__copy reveal">
          <span className="kicker">Admission</span>
          <h2>Book your free trial class</h2>
          <p>
            Fill this short form and we will confirm your slot on WhatsApp
            within a few hours. No payment needed to book a trial.
          </p>

          <ul className="ticks ticks--lg">
            <li>Free trial class — pay only if you like it</li>
            <li>Pick your own daily time slot</li>
            <li>Doorstep pickup available in nearby areas</li>
            <li>Learner&apos;s licence + DL paperwork included</li>
          </ul>

          <div className="enroll__call">
            <span>Prefer to talk?</span>
            <a
              href={telLink}
              className="enroll__phone"
              aria-label={`Call ${site.name} at ${site.phoneDisplay}`}
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="formcard reveal">
          <EnrollForm />
        </div>
      </div>
    </section>
  );
}
