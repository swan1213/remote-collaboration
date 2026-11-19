import { services } from "../data/content";
import { Arrow, Icon, Reveal, SectionHead } from "./ui";

export default function Services() {
  return (
    <section className="section services dark" id="services">
      <div className="container">
        <SectionHead
          kicker="Services"
          title="What we build"
          sub="A senior engineer leads every project, and you work with the same team from the first call to the long run."
        />
        <div className="service-grid">
          {services.map((s, i) => (
            <Reveal as="article" key={s.title} className={`service-card${s.featured ? " featured" : ""}`} delay={(i % 3) * 80}>
              <div className="svc-icon"><Icon name={s.icon} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.tags && (
                <ul className="svc-tags">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
              {s.cta && <a href="#contact" className="link-arrow light">{s.cta} <Arrow /></a>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
