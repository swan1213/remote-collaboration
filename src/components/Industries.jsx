import { industries } from "../data/content";

export default function Industries() {
  return (
    <section className="trusted" aria-label="Industries we serve">
      <div className="container trusted-inner">
        <p className="trusted-label">Built for teams across</p>
        <div className="marquee">
          <ul className="marquee-track">
            {industries.map((name) => <li key={name}>{name}</li>)}
            {/* duplicated for a seamless loop */}
            {industries.map((name) => <li key={`${name}-dup`} aria-hidden="true">{name}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
