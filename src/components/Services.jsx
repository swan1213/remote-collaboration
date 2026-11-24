import { services } from "../data/content";
import { Heading } from "./ui";

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container split">
        <div className="split-aside">
          <Heading label="Services" title="What we do" intro={services.intro} />
          <a href="#contact" className="text-link">Not sure we're a fit? Ask us</a>
        </div>
        <ul className="service-list">
          {services.items.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
