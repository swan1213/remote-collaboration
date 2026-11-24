import { about, founders, partners } from "../data/content";
import { Heading } from "./ui";

const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");

export function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-top">
          <Heading label="About" title={about.title} />
          <div className="prose">
            {about.text.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>

        <blockquote className="quote">
          <p>{about.quote}</p>
        </blockquote>

        <div className="founders">
          {founders.map((f) => (
            <article key={f.name} className="founder">
              {f.photo
                ? <img className="founder-photo" src={f.photo} alt={`Portrait of ${f.name}`} loading="lazy" />
                : <div className="founder-initials" aria-hidden="true">{initials(f.name)}</div>}
              <div>
                <h3>{f.name}</h3>
                <p className="founder-role">{f.role}</p>
                <p>{f.bio}</p>
              </div>
            </article>
          ))}
        </div>

        <dl className="details">
          {about.details.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section id="partners" className="section partners">
      <div className="container">
        <div className="panel panel-sand partners-panel">
          <div>
            <p className="label">Partners</p>
            <h2>{partners.title}</h2>
          </div>
          <div>
            <div className="prose">
              {partners.text.map((p) => <p key={p}>{p}</p>)}
            </div>
            <a href="#contact" className="btn btn-dark">Talk to us about partnering</a>
          </div>
        </div>
      </div>
    </section>
  );
}
