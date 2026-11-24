import { useState } from "react";
import { interests, site } from "../data/content";
import { Heading } from "./ui";

const EMPTY = { name: "", email: "", company: "", interest: interests[0], message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const hasCalendly = /^https:\/\/calendly\.com\/[^/?#]+/.test(site.bookingUrl || "");

function calendlyEmbedUrl(url) {
  const u = new URL(url);
  u.searchParams.set("hide_gdpr_banner", "1");
  u.searchParams.set("primary_color", "1d2b24");
  u.searchParams.set("embed_type", "Inline");
  u.searchParams.set("embed_domain", window.location.hostname || "localhost");
  return u.toString();
}

function Calendar() {
  const [loaded, setLoaded] = useState(false);
  if (!hasCalendly) {
    return <p className="muted">Online booking isn't set up yet. Please use the form instead.</p>;
  }
  return (
    <>
      <div className={`cal-frame${loaded ? " loaded" : ""}`}>
        {!loaded && <p className="cal-loading">Loading calendar…</p>}
        <iframe
          src={calendlyEmbedUrl(site.bookingUrl)}
          title={`Book a ${site.bookingTitle} with ${site.name}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <p className="small muted">
        Calendar not loading? <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Open it on Calendly</a>.
      </p>
    </>
  );
}

function MessageForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: false }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = { name: !form.name.trim(), email: !EMAIL_RE.test(form.email.trim()), message: !form.message.trim() };
    setErrors(er);
    if (Object.values(er).some(Boolean)) {
      setStatus({ type: "err", msg: "Please add your name, a valid email address and a short message." });
      e.currentTarget.querySelector("[aria-invalid='true']")?.focus();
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
        setStatus({ type: "ok", msg: "Thanks, your message is on its way. We'll reply within one working day." });
      } catch {
        setStatus({ type: "err", msg: `That didn't go through. Please email us at ${site.email}.` });
      } finally {
        setSending(false);
      }
      return;
    }

    const subject = `${form.interest}: message from ${form.name}${form.company ? `, ${form.company}` : ""}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "-"}\nTopic: ${form.interest}\n\n${form.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ type: "ok", msg: "Your email app should open with the message filled in." });
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          <span>Name</span>
          <input type="text" name="name" autoComplete="name" value={form.name} onChange={update} aria-invalid={!!errors.name} />
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" autoComplete="email" value={form.email} onChange={update} aria-invalid={!!errors.email} />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>Company <em>(optional)</em></span>
          <input type="text" name="company" autoComplete="organization" value={form.company} onChange={update} />
        </label>
        <label>
          <span>Topic</span>
          <select name="interest" value={form.interest} onChange={update}>
            {interests.map((i) => <option key={i}>{i}</option>)}
          </select>
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows={6} value={form.message} onChange={update} aria-invalid={!!errors.message}
          placeholder="A few lines about what you're building and when you'd like to start." />
      </label>
      <div className="form-foot">
        <button type="submit" className="btn btn-dark" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
        <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.msg}</p>
      </div>
    </form>
  );
}

export default function Contact() {
  const [tab, setTab] = useState("call");
  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <div className="contact-aside">
          <Heading label="Contact" title="Tell us what you're working on" />
          <p className="intro">
            Book a call, or email <a href={`mailto:${site.email}`}>{site.email}</a>. We reply within one working day.
          </p>
          <p className="aside-note">{site.office}<br />{site.workingHours}</p>
        </div>

        <div className="contact-card">
          <div className="switch" role="tablist" aria-label="Contact options">
            <button role="tab" type="button" aria-selected={tab === "call"} onClick={() => setTab("call")}>Book a call</button>
            <button role="tab" type="button" aria-selected={tab === "message"} onClick={() => setTab("message")}>Send a message</button>
          </div>
          <div role="tabpanel" className="contact-panel">
            {tab === "call" ? <Calendar /> : <MessageForm />}
          </div>
        </div>
      </div>
    </section>
  );
}
