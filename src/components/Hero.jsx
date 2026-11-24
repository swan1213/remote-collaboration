import { facts, hero } from "../data/content";
import { Photo } from "./ui";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <p className="eyebrow"><span className="dot" aria-hidden="true"></span>{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <div className="hero-row">
          <p className="hero-intro">{hero.intro}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-dark">Book a 30-minute call</a>
            <a href="#services" className="text-link">What we do</a>
          </div>
        </div>
      </div>

      <div className="container wide hero-media">
        <Photo {...hero.photo} priority captionStyle="overlay" />
        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
