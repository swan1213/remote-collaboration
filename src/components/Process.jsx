import { process } from "../data/content";
import { Heading } from "./ui";

export default function Process() {
  return (
    <section id="process" className="section process">
      <div className="container">
        <Heading label="How we work" title="How a project usually runs" intro={process.intro} />
        <ol className="steps">
          {process.steps.map((s) => (
            <li key={s.title}>
              <p className="step-when">{s.when}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
