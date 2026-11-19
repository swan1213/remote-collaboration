import { partnerSteps, partnerTypes, values } from "../data/content";
import { Arrow, Reveal, SectionHead } from "./ui";

export function Partnership() {
  return (
    <section className="section partnership dark" id="partnership">
      <div className="container">
        <div className="partner-grid">
          <div className="partner-copy">
            <p className="kicker">Bayanihan Partner Program</p>
            <h2>You bring the relationships. <em>We bring the build.</em></h2>
            <p className="sub">
              <em>Bayanihan</em> is the Filipino tradition of neighbours carrying a whole house together. Our partnership program works the same way. You know the businesses that need software, and we have the engineers to deliver it. <strong>You don't need to be technical to work with us.</strong>
            </p>
            <div className="partner-types">
              {partnerTypes.map((t) => (
                <article key={t.title}>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </article>
              ))}
            </div>
            <p className="fine">
              Who it's for: founders, consultants, agency owners and business professionals, especially in the US, Canada, Australia and the UK. Exact terms are agreed in writing for each partner.
            </p>
            <a href="#contact" className="btn btn-gold btn-lg">Apply to partner <Arrow /></a>
          </div>

          <ol className="partner-steps">
            {partnerSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80}>
                <span>{i + 1}</span>
                <div><strong>{s.title}</strong><p>{s.text}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section className="section values">
      <div className="container">
        <SectionHead layout="center" kicker="What we stand for" title={<>Filipino values, <em>global standards</em></>} />
        <div className="values-grid">
          {values.map((v, i) => (
            <Reveal as="article" className="value" key={v.title} delay={i * 80}>
              <h3>{v.title}</h3>
              <p className="value-tl">{v.tagline}</p>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
