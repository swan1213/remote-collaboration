import { commitments, manila, skylinePhoto } from "../data/content";
import { useOfficeHoursForVisitor } from "../hooks";
import { Heading, Photo } from "./ui";

function OfficeHoursNote() {
  const info = useOfficeHoursForVisitor();
  if (!info) return null;
  if (info.sameAsManila) {
    return <p className="hours-note">You're in the same time zone as us, so our working days line up exactly.</p>;
  }
  return (
    <p className="hours-note">
      Our office hours, 9:00 to 18:00 in Manila, are <strong>{info.from} to {info.to}</strong> where you are ({info.city})
      {info.dayShift ? <>, starting the evening before our {info.manilaDay}.</> : "."}
    </p>
  );
}

export default function WhyUs() {
  return (
    <>
      <section id="why-us" className="section why-us">
        <div className="container">
          <div className="panel panel-green">
            <Heading label="Why us" title="What you can expect from us" light />
            <ul className="commitments">
              {commitments.map((c) => (
                <li key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section manila" aria-labelledby="manila-title">
        <div className="container manila-grid">
          <div>
            <div className="collage">
              <Photo {...manila.photo} caption="" className="collage-main" />
              <Photo {...skylinePhoto} caption="" className="collage-small" />
            </div>
            <p className="collage-caption">{manila.collageCaption}</p>
          </div>
          <div className="manila-copy">
            <p className="label">The Philippines</p>
            <h2 id="manila-title">{manila.title}</h2>
            <p className="intro">{manila.lead}</p>
            <dl className="manila-points">
              {manila.points.map((p) => (
                <div key={p.title}>
                  <dt>{p.title}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </dl>
            <OfficeHoursNote />
          </div>
        </div>
      </section>
    </>
  );
}
