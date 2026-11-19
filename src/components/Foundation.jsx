import { pillars, ways } from "../data/content";
import { Reveal, SectionHead } from "./ui";

export default function Foundation() {
  return (
    <section className="section foundation">
      <div className="container">
        <SectionHead
          layout="center"
          kicker="Our foundation"
          title={<>Three disciplines, <em>one thread</em></>}
          sub={<>"Habi" means <strong>weave</strong> in Filipino. Every product we ship weaves together architecture, analytics and automation.</>}
        />

        <div className="pillars">
          {pillars.map((p, i) => (
            <Reveal as="article" className="pillar" key={p.title} delay={i * 80}>
              <div className="pillar-num">{String(i + 1).padStart(2, "0")}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="ways">
          <p className="ways-label">Three ways we show up</p>
          <div className="ways-grid">
            {ways.map((w) => (
              <div key={w.title}><strong>{w.title}</strong><span>{w.text}</span></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
