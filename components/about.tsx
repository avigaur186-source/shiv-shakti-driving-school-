import Image from "next/image";
import { site } from "@/lib/site";

export function About() {
  return (
    <section className="section section--ink" id="about">
      <div className="wrap about">
        <div className="about__media reveal">
          <Image
            src="/assets/a_cutout_isolated_png_image_on_a_transparent_check.png"
            alt="Shiv Prakash Gaur, owner and head trainer of Shiv Shakti Driving School, standing beside the school's learner car in Jodhpur"
            width={1536}
            height={1024}
            sizes="(max-width: 900px) 100vw, 44vw"
          />
        </div>
        <div className="about__copy reveal">
          <span className="kicker kicker--light">Meet your instructor</span>
          <h2>{site.owner}</h2>
          <p className="about__role">
            Founder &amp; Head Trainer · Shiv Shakti Driving School, Jhalamand
            Circle
          </p>
          <p>
            For over fifteen years, Shiv Prakash Gaur has taught people across
            Jodhpur how to drive — school students, working professionals,
            homemakers and senior citizens alike. His rule is simple:{" "}
            <em>nobody leaves the seat until they can drive alone calmly.</em>
          </p>
          <p>
            Classes are one-to-one, in Hindi or English, with the same trainer
            throughout so your progress never restarts from zero. Families from
            Jhalamand, Mandore, Shastri Nagar and Pali Road have trusted the
            school for both car and two-wheeler training.
          </p>
          <blockquote className="quote">
            “Driving is not about speed. It is about judgement — and judgement
            comes with patient practice.”
            <cite>— Shiv Prakash Gaur</cite>
          </blockquote>
          <a href="#enroll" className="btn btn--primary">
            Start with a free trial
          </a>
        </div>
      </div>
    </section>
  );
}
