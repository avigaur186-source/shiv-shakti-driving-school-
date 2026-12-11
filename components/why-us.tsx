const features = [
  {
    title: "Taught by the owner himself",
    text: "Shiv Prakash Gaur personally trains beginners and reviews every learner's progress. You get an experienced instructor, not a random substitute.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="m16 11 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Dual-control training cars",
    text: "Well-maintained cars with a second set of pedals for the trainer. Mistakes are corrected safely — perfect for absolute first-timers.",
    icon: (
      <>
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <path d="M9 17h6" />
        <circle cx="17" cy="17" r="2" />
      </>
    ),
  },
  {
    title: "Women trainers available",
    text: "Separate batches and female instructors for women and girl students, so every learner feels comfortable from day one.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    title: "Full RTO paperwork support",
    text: "Learner's licence, slot booking, medical form, LL test practice and permanent licence — we handle the running around for you.",
    icon: (
      <>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M15 2v5h5" />
        <path d="m9 15 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Timings that fit your day",
    text: "Early morning, afternoon or evening slots from 7 AM to 7 PM. Classes run all seven days — including Sunday practice runs.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: "Real Jodhpur road practice",
    text: "Training on quiet side roads first, then real traffic near Jhalamand Circle, Mandore Road, Pali Road and highway entry/exit.",
    icon: (
      <>
        <circle cx="6" cy="19" r="3" />
        <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
        <circle cx="18" cy="5" r="3" />
      </>
    ),
  },
];

export function WhyUs() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="kicker">Why learners choose us</span>
          <h2>A driving school that treats you like family</h2>
          <p>
            No shouting, no rushed lessons, no hidden charges. Only calm,
            structured practice until you can drive alone with confidence.
          </p>
        </header>

        <div className="grid grid--3">
          {features.map((feature) => (
            <article className="card reveal" key={feature.title}>
              <span className="card__ico" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {feature.icon}
                </svg>
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
