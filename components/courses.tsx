import { CourseButton } from "@/components/course-button";
import { courses } from "@/lib/data";

export function Courses() {
  return (
    <section className="section section--tint" id="courses">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="kicker">Courses &amp; fees</span>
          <h2>Pick the course that fits you</h2>
          <p>
            Transparent fees, no registration charges. Every course includes
            licence guidance from our team.
          </p>
        </header>

        <div className="grid grid--4">
          {courses.map((course) => (
            <article className="course reveal" key={course.name}>
              {course.tag && <span className="course__tag">{course.tag}</span>}
              <h3>{course.name}</h3>
              <p className="course__price">
                ₹{course.price.toLocaleString("en-IN")}{" "}
                <small>/ {course.unit}</small>
              </p>
              <ul className="ticks">
                {course.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <CourseButton course={course.name}>
                Join this course
              </CourseButton>
            </article>
          ))}
        </div>

        <p className="note reveal">
          Fees are for training and guidance only; government RTO test fees are
          paid directly at the RTO office.{" "}
          <a href="#enroll">Not sure which course? Ask us →</a>
        </p>
      </div>
    </section>
  );
}
