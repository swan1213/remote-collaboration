import { site, whyPh, whyUs, worldCities } from "../data/content";
import { formatLongDate, formatTime, useNow, workState } from "../hooks";
import { Arrow, Reveal, SectionHead } from "./ui";

function WorldClock() {
  const now = useNow();
  return (
    <Reveal as="aside" className="tz-widget" aria-label="Live world clock">
      <div className="tz-head">
        <p>Right now in Manila</p>
        <div className="tz-main">{formatTime(now, "Asia/Manila")}</div>
        <p className="tz-date">{formatLongDate(now, "Asia/Manila")} · PHT (UTC+8)</p>
      </div>
      <ul className="tz-list">
        {worldCities.map(({ city, tz }) => {
          const state = workState(now, tz);
          return (
            <li key={tz}>
              <span className="city">{city}</span>
              <span className="time">{formatTime(now, tz)}</span>
              <span className={`state${state.on ? " on" : ""}`}>{state.label}</span>
            </li>
          );
        })}
      </ul>
      <p className="tz-note">Our team is flexible and can cover US mornings, EU afternoons and all of APAC business hours.</p>
    </Reveal>
  );
}

const pad = (n) => String(n).padStart(2, "0");

export default function WhyUs() {
  const [featured, ...rest] = whyUs;
  return (
    <section className="section why-us" id="why-us">
      <div className="container">
        <SectionHead
          layout="center"
          kicker="Why us"
          title={<>Why collaborate with <em className="nowrap">{site.name}?</em></>}
          sub="We're not an outsourcing vendor that disappears once the invoice is paid. Think of us as an extension of your own team that happens to be based in Manila."
        />

        {/* 01 — what makes us different */}
        <Reveal as="article" className="why-us-card featured">
          <div className="why-us-copy">
            <span className="why-us-num">01</span>
            <h3>{featured.title}</h3>
            <p>{featured.text}</p>
            <a href="#contact" className="link-arrow light">Talk to an engineer <Arrow /></a>
          </div>
          <ul className="pill-list">
            {featured.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Reveal>

        {/* 02 — the Philippine advantage */}
        <div className="why-sub">
          <div>
            <span className="why-us-num">02</span>
            <p className="why-sub-kicker">The Philippine advantage</p>
            <h3>When you sleep, <em>we ship.</em></h3>
          </div>
          <p>
            The Philippines has one of the world's largest English-speaking tech workforces, and the culture runs on hospitality and hard work. Manila's UTC+8 timezone gives you a real handoff instead of a delay.
          </p>
        </div>

        <div className="why-grid">
          <div className="why-cards">
            {whyPh.map((w, i) => (
              <Reveal as="article" className="why-card" key={w.title} delay={i * 80}>
                <span className="why-big">{w.big}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>
          <WorldClock />
        </div>

        {/* 03+ — trust, partnerships, approach */}
        <div className="why-us-grid">
          {rest.map((card, i) => (
            <Reveal as="article" className="why-us-card" key={card.title} delay={i * 80}>
              <span className="why-us-num">{pad(i + 3)}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <ul className="pill-list">
                {card.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
