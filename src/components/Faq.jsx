import { useId, useState } from "react";
import { faqs } from "../data/content";

function FaqItem({ q, a, open, onToggle }) {
  const id = useId();
  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <h3>
        <button className="faq-q" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          {q}
          <span className="faq-icon" aria-hidden="true"></span>
        </button>
      </h3>
      <div className="faq-a" id={id} role="region" aria-hidden={!open}>
        <div><p>{a}</p></div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="section faq sand" id="faq">
      <div className="container faq-grid">
        <div className="faq-intro">
          <p className="kicker">FAQ</p>
          <h2>Questions, answered</h2>
          <p className="sub">Don't see yours here? <a href="#contact">Ask us directly</a>. We reply within one business day.</p>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <FaqItem
              key={f.q}
              {...f}
              open={openIndex === i}
              onToggle={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
