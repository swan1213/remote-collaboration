import { useEffect, useMemo, useState } from "react";
import { heroCode, heroStats } from "../data/content";
import { prefersReducedMotion, useCountUp } from "../hooks";
import { Arrow, FlagDots, Reveal } from "./ui";

function Sun() {
  return (
    <svg className="sun" viewBox="-100 -100 200 200">
      <g className="sun-rays">
        <g id="raygroup">
          <path d="M0-30 L-4-92 L0-98 L4-92Z" />
          <path d="M0-30 L-2.6-78 L0-82 L2.6-78Z" transform="rotate(-12)" />
          <path d="M0-30 L-2.6-78 L0-82 L2.6-78Z" transform="rotate(12)" />
        </g>
        {[45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <use key={deg} href="#raygroup" transform={`rotate(${deg})`} />
        ))}
      </g>
      <circle r="26" />
    </svg>
  );
}

/** Code block that types itself out with syntax colours. */
function TypedCode() {
  const total = useMemo(() => heroCode.reduce((n, [, t]) => n + t.length, 0), []);
  const [count, setCount] = useState(() => (prefersReducedMotion() ? total : 0));

  useEffect(() => {
    if (count >= total) return;
    // find the last typed character to pause a little longer on new lines
    let seen = 0, lastChar = "";
    for (const [, text] of heroCode) {
      if (seen + text.length >= count) { lastChar = text[count - seen - 1] ?? ""; break; }
      seen += text.length;
    }
    const delay = count === 0 ? 600 : lastChar === "\n" ? 120 : 18 + Math.random() * 30;
    const id = setTimeout(() => setCount((c) => Math.min(total, c + 1 + (Math.random() < 0.3 ? 1 : 0))), delay);
    return () => clearTimeout(id);
  }, [count, total]);

  let remaining = count;
  return (
    <code>
      {heroCode.map(([cls, text], i) => {
        if (remaining <= 0) return null;
        const part = text.slice(0, remaining);
        remaining -= text.length;
        return cls ? <span key={i} className={cls}>{part}</span> : <span key={i}>{part}</span>;
      })}
    </code>
  );
}

function Stat({ value, suffix, text, label }) {
  const [ref, n] = useCountUp(value ?? 0);
  return (
    <div>
      <dt ref={ref}>{text ?? <>{n}{suffix}</>}</dt>
      <dd>{label}</dd>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="weave"></div>
        <Sun />
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <Reveal as="p" className="eyebrow"><FlagDots /> Engineering studio · Manila, Philippines</Reveal>
          <Reveal as="h1" delay={80}>
            We weave <em>software</em><br /> and the teams<br className="hide-sm" /> that ship it.
          </Reveal>
          <Reveal as="p" className="lead" delay={160}>
            Senior Filipino engineers building full-stack platforms, AI automation, CMS and CRM systems for founders and enterprises worldwide. We work business-first and in the open, and we stay with you after launch.
          </Reveal>
          <Reveal className="hero-ctas" delay={240}>
            <a href="#contact" className="btn btn-gold btn-lg">Start a conversation <Arrow /></a>
            <a href="#services" className="btn btn-ghost btn-lg">Our services</a>
          </Reveal>
          <Reveal as="dl" className="hero-stats" delay={320}>
            {heroStats.map((s) => <Stat key={s.label} {...s} />)}
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={200}>
          <div className="code-card">
            <div className="code-head">
              <span className="tl r"></span><span className="tl y"></span><span className="tl g"></span>
              <span className="code-file">assemble.ts</span>
              <span className="code-status"><i></i> live</span>
            </div>
            <pre className="code-body"><TypedCode /><span className="caret" aria-hidden="true"></span></pre>
          </div>
          <div className="float-chip chip-1"><span>🚀</span> Shipped to production</div>
          <div className="float-chip chip-2"><span className="mini-dot"></span> Weekly demo · Fri 9:00 AM PHT</div>
        </Reveal>
      </div>
    </section>
  );
}
