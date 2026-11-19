import { useRef } from "react";
import { useInView } from "../hooks";

/** Fades/slides children in when scrolled into view. */
export function Reveal({ as: Tag = "div", className = "", delay = 0, style, children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <Tag
      ref={ref}
      className={`reveal${inView ? " in" : ""}${className ? " " + className : ""}`}
      style={{ transitionDelay: `${Math.min(delay, 400)}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Section heading: kicker + title (+ optional sub). layout = "split" | "center" */
export function SectionHead({ kicker, title, sub, layout = "split", children }) {
  return (
    <div className={`section-head ${layout}`}>
      <div>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
        {layout === "center" && sub && <p className="sub">{sub}</p>}
      </div>
      {layout === "split" && sub && <p className="sub">{sub}</p>}
      {children}
    </div>
  );
}

export function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export function FlagDots() {
  return (
    <span className="flag-dots" aria-hidden="true">
      <i></i><i></i><i></i>
    </span>
  );
}

export function BrandMark({ variant = "dark" }) {
  const bg = variant === "dark" ? "currentColor" : "#F2B705";
  const lines = variant === "dark" ? "#F2B705" : "#0B1A33";
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill={bg} />
      <path d="M9 14h22M9 20h22M9 26h22" stroke={lines} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M14 9v22M20 9v22M26 9v22" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="3.2 2.8" />
    </svg>
  );
}

const ICONS = {
  code: <><path d="M4 5h16v11H4zM8 20h8M12 16v4" /><path d="m9 9-2 2 2 2M15 9l2 2-2 2" /></>,
  ai: <><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2 19 19M5 19l2.8-2.8M16.2 7.8 19 5" /></>,
  cms: <><path d="M4 4h16v16H4z" /><path d="M4 9h16M9 9v11" /></>,
  crm: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 6h5M16 10h5M18 14h3" /></>,
  cloud: <><path d="M7 18a4 4 0 0 1-.7-7.95A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z" /><path d="m10 14 2-2 2 2M12 12v5" /></>,
  team: <><circle cx="7" cy="8" r="2.5" /><circle cx="17" cy="8" r="2.5" /><circle cx="12" cy="15" r="2.5" /><path d="M2.5 20c.6-2.3 2.4-4 4.5-4M21.5 20c-.6-2.3-2.4-4-4.5-4M8 21.5c.5-2 2-3.5 4-3.5s3.5 1.5 4 3.5" /></>,
};

export function Icon({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;
}
