import { companyProfile, founders } from "../data/content";
import { Reveal, SectionHead } from "./ui";

// "Juan Dela Cruz" → "JC"
const initials = (name) => {
  const words = name.trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
};

export function Team() {
  return (
    <section className="section team sand" id="team">
      <div className="container">
        <SectionHead
          kicker="Founders"
          title="The people behind the code"
          sub="Our leadership is hands-on. The people who sell you the project also help build it."
        />
        <div className="founders">
          {founders.map((f, i) => (
            <Reveal as="article" className="founder" key={f.name} delay={i * 80}>
              {f.photo ? (
                <img className="avatar photo" src={f.photo} alt={f.name} />
              ) : (
                <div className={`avatar${i % 2 ? " alt" : ""}`} aria-hidden="true">{initials(f.name)}</div>
              )}
              <div>
                <h3>{f.name}</h3>
                <p className="role">{f.role}</p>
                <p>{f.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Company() {
  return (
    <section className="section company" id="company">
      <div className="container company-grid">
        <div>
          <p className="kicker">Company profile</p>
          <h2>At a glance</h2>
          <p className="sub">We're a registered Philippine company working with clients worldwide.</p>
        </div>
        <Reveal as="dl" className="profile">
          {companyProfile.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
