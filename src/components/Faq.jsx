import { faqs, site } from "../data/content";
import { Heading } from "./ui";

export default function Faq() {
  return (
    <section id="faq" className="section faq">
      <div className="container split">
        <div className="split-aside">
          <Heading label="FAQ" title="Common questions" />
          <p className="aside-note">
            Something else on your mind? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
