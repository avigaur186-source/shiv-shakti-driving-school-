import { steps } from "@/lib/data";

export function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="kicker">How it works</span>
          <h2>From first call to licence in 4 steps</h2>
        </header>

        <ol className="steps">
          {steps.map((step, index) => (
            <li className="step reveal" key={step.title}>
              <span className="step__n">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
