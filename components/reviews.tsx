import { Star } from "lucide-react";
import { reviews } from "@/lib/data";

const stars = [0, 1, 2, 3, 4];

export function Reviews() {
  return (
    <section className="section section--tint" id="reviews">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="kicker">Learner reviews</span>
          <h2>Real people, real driving confidence</h2>
        </header>

        <div className="grid grid--3">
          {reviews.map((review) => (
            <figure className="review reveal" key={review.name}>
              <div className="stars" role="img" aria-label="Rated 5 out of 5">
                {stars.map((star) => (
                  <Star
                    key={star}
                    size={14}
                    fill="currentColor"
                    strokeWidth={0}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
