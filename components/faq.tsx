import { faqs } from "@/lib/data";

export function Faq() {
  return (
    <section className="section section--tint" id="faq">
      <div className="wrap">
        <header className="sec-head reveal">
          <span className="kicker">FAQ</span>
          <h2>Questions learners ask us</h2>
        </header>

        <div className="faq">
          {faqs.map((faq, index) => (
            <details className="reveal" key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
