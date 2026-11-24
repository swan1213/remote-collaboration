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

/** Pre-filled email as a fallback when the form service can't be reached. */
function mailtoLink(form) {
  const subject = `${form.interest}: message from ${form.name}${form.company ? `, ${form.company}` : ""}`;
  const body = `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "-"}\nTopic: ${form.interest}\n\n${form.message}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function MessageForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);
  const [honey, setHoney] = useState("");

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

    if (!site.formEndpoint) {
      window.location.href = mailtoLink(form);
      setStatus({ type: "ok", msg: "Your email app should open with the message filled in." });
      return;
    }

    setSending(true);
    setStatus({ type: "", msg: "Sending…" });
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(), // used as the reply-to address
          company: form.company.trim() || "-",
          topic: form.interest,
          message: form.message.trim(),
          _subject: `Website enquiry: ${form.interest} from ${form.name.trim()}`,
          _template: "table",
          _captcha: "false",
          _honey: honey, // spam trap: real visitors never fill this in
        }),
      });
      const data = await res.json().catch(() => ({}));
      // FormSubmit answers { success: "true" | "false", message }, Formspree answers { ok: true }
      const ok = res.ok && (data.success === true || data.success === "true" || data.ok === true);
      if (!ok) throw new Error(data.message || res.statusText || "Request failed");
      setForm(EMPTY);
      setStatus({ type: "ok", msg: "Thanks, your message has been sent. We'll reply within one working day." });
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus({ type: "err", msg: "Sorry, that didn't go through.", fallback: true });
    } finally {
      setSending(false);
    }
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
      {/* honeypot field, hidden from people; bots tend to fill it in */}
      <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true"
        value={honey} onChange={(e) => setHoney(e.target.value)} />
      <div className="form-foot">
        <button type="submit" className="btn btn-dark" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
        <p className={`form-status ${status.type}`} role="status" aria-live="polite">
          {status.msg}
          {status.fallback && (
            <> You can email us directly at <a href={mailtoLink(form)}>{site.email}</a>.</>
          )}
        </p>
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
