import { stack, steps } from "../data/content";
import { Reveal, SectionHead } from "./ui";

export function Process() {
  return (
    <section className="section process sand" id="process">
      <div className="container">
        <SectionHead layout="center" kicker="How we work" title={<>Listen first. Build in the open. <em>Stay.</em></>} />
        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal as="li" className="step" key={s.title} delay={i * 80}>
              <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p className="step-tl">{s.tagline}</p>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="section stack">
      <div className="container">
        <SectionHead
          kicker="Our stack"
          title="Modern tools, chosen to fit"
          sub="We pick tools for your problem, not because they're in fashion. These are the ones we use most."
        />
        <div className="stack-grid">
          {stack.map((col, i) => (
            <Reveal className="stack-col" key={col.title} delay={i * 80}>
              <h3>{col.title}</h3>
              <ul>{col.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
