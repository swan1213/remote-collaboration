import { useId, useState } from "react";
import { interests, site } from "../data/content";
import { formatTime, useNow } from "../hooks";
import { Arrow, Reveal, SectionHead } from "./ui";

const EMPTY = { name: "", email: "", company: "", interest: interests[0], message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** True when bookingUrl points at a real Calendly event, e.g. calendly.com/name/15min */
const hasCalendly = /^https:\/\/calendly\.com\/[^/?#]+/.test(site.bookingUrl || "");

function calendlyEmbedUrl(url) {
  const u = new URL(url);
  u.searchParams.set("hide_gdpr_banner", "1");
  u.searchParams.set("primary_color", "1c3563"); // brand navy
  u.searchParams.set("embed_type", "Inline");
  if (typeof window !== "undefined") u.searchParams.set("embed_domain", window.location.hostname || "localhost");
  return u.toString();
}

/* ---------------- Booking calendar ---------------- */
function BookingCalendar({ onSwitchToForm }) {
  const [loaded, setLoaded] = useState(false);

  if (!hasCalendly) {
    return (
      <div className="cal-fallback">
        <div className="cal-fallback-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" /></svg>
        </div>
        <h4>Online booking is coming soon</h4>
        <p>In the meantime, send us a message and we'll reply with a few time slots that work in your timezone.</p>
        <button type="button" className="btn btn-gold" onClick={onSwitchToForm}>Send a message <Arrow /></button>
        {import.meta.env.DEV && (
          <p className="dev-hint">
            Dev note (only visible locally): set <code>site.bookingUrl</code> in <code>src/data/content.js</code> to your Calendly event link to show the calendar here.
          </p>
        )}
      </div>
    );
  }

  return (
    <>
      <div className={`cal-frame${loaded ? " loaded" : ""}`}>
        {!loaded && (
          <div className="cal-skeleton" aria-hidden="true">
            <span className="sk sk-sm"></span>
            <span className="sk sk-lg"></span>
            <div className="sk-grid">{Array.from({ length: 35 }, (_, i) => <i key={i}></i>)}</div>
          </div>
        )}
        <iframe
          src={calendlyEmbedUrl(site.bookingUrl)}
          title={`Book a ${site.bookingTitle} with ${site.name}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <p className="cal-help">
        Trouble with the calendar?{" "}
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Open Calendly in a new tab ↗</a>
      </p>
    </>
  );
}

/* ---------------- Message form ---------------- */
function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: false }));
  };

  const validate = () => {
    const er = {
      name: !form.name.trim(),
      email: !EMAIL_RE.test(form.email.trim()),
      message: !form.message.trim(),
    };
    setErrors(er);
    return !Object.values(er).some(Boolean);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus({ type: "err", msg: "Please fill in your name, a valid email and a short message." });
      e.currentTarget.querySelector(".invalid")?.focus();
      return;
    }

    if (site.formEndpoint) {
      setSending(true);
      setStatus({ type: "", msg: "Sending…" });
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error(res.statusText);
        setForm(EMPTY);
        setStatus({ type: "ok", msg: "Salamat! Thanks — we'll reply within one business day." });
      } catch {
        setStatus({ type: "err", msg: `Something went wrong. Please email us at ${site.email}.` });
      } finally {
        setSending(false);
      }
      return;
    }

    // No endpoint configured → open the visitor's email app
    const subject = `[${form.interest}] Inquiry from ${form.name}${form.company ? " — " + form.company : ""}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "-"}\nInterested in: ${form.interest}\n\n${form.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ type: "ok", msg: "Opening your email app… Salamat!" });
  };

  const cls = (field) => (errors[field] ? "invalid" : undefined);

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          <span>Your name</span>
          <input type="text" name="name" autoComplete="name" value={form.name} onChange={update} className={cls("name")} aria-invalid={!!errors.name} required />
        </label>
        <label>
          <span>Work email</span>
          <input type="email" name="email" autoComplete="email" value={form.email} onChange={update} className={cls("email")} aria-invalid={!!errors.email} required />
        </label>
      </div>
      <label>
        <span>Company</span>
        <input type="text" name="company" autoComplete="organization" value={form.company} onChange={update} />
      </label>
      <fieldset className="chips">
        <legend>I'm interested in</legend>
        {interests.map((opt) => (
          <label key={opt}>
            <input type="radio" name="interest" value={opt} checked={form.interest === opt} onChange={update} />
            <span>{opt}</span>
          </label>
        ))}
      </fieldset>
      <label>
        <span>Tell us about it</span>
        <textarea name="message" rows={5} value={form.message} onChange={update} className={cls("message")} aria-invalid={!!errors.message} required placeholder="What are you building, and what does success look like?" />
      </label>
      <button type="submit" className="btn btn-gold btn-lg btn-block" disabled={sending}>
        {sending ? "Sending…" : <>Send message <Arrow /></>}
      </button>
      <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.msg}</p>
    </form>
  );
}

/* ---------------- Section ---------------- */
const TABS = [
  { id: "call", label: "Book a call", title: "Prefer to talk? Book a call", sub: "Pick a 30-minute slot directly in our calendar. Times are shown in your own timezone." },
  { id: "message", label: "Send a message", title: "Prefer to write? Send a message", sub: "Tell us a little about your project and a senior engineer will reply within one business day." },
];

export default function Contact() {
  const [tab, setTab] = useState("call");
  const baseId = useId();
  const now = useNow();
  const current = TABS.find((t) => t.id === tab);

  const onTabKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const idx = TABS.findIndex((t) => t.id === tab);
    const next = TABS[(idx + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
    setTab(next.id);
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
  };

  return (
    <section className="section contact dark" id="contact">
      <div className="container">
        <SectionHead
          layout="center"
          kicker="Contact"
          title={<>Let's build something <em>that lasts.</em></>}
          sub="Tell us what you're working on, or book a 30-minute call. There's no sales pitch, just a straight conversation with an engineer."
        />

        <Reveal className="contact-card">
          <div className="contact-tabs" role="tablist" aria-label="How would you like to reach us?" onKeyDown={onTabKey}>
            {TABS.map((t) => (
              <button
                key={t.id}
                id={`${baseId}-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                aria-controls={`${baseId}-panel`}
                tabIndex={tab === t.id ? 0 : -1}
                className={tab === t.id ? "active" : undefined}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="contact-panel" id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${tab}`}>
            <div className="contact-panel-head">
              <h3>{current.title}</h3>
              <p>{current.sub}</p>
            </div>
            {tab === "call" ? <BookingCalendar onSwitchToForm={() => setTab("message")} /> : <ContactForm />}
          </div>
        </Reveal>

        <ul className="contact-points">
          <li>
            <span className="cp-label">Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <span className="cp-label">Office</span>
            <span>{site.office}</span>
          </li>
          <li>
            <span className="cp-label">Hours</span>
            <span>{site.workingHours} <span className="cp-now">· now {formatTime(now, "Asia/Manila")}</span></span>
          </li>
        </ul>
      </div>
    </section>
  );
}
