import type { ContactFormValues } from "./contact-schema";
import { site } from "./site";

/**
 * Pre-filled email used as a fallback when the form service can't be reached (or isn't configured).
 * The browser opens a mailto: link and the visitor presses Send in Gmail, Outlook, Apple Mail
 * or whichever app they use.
 */
export function contactEmail(values: ContactFormValues) {
  const subject = `Website message: ${values.subject.trim()}`;
  const body = [
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Country: ${values.country}`,
    "",
    values.message.trim(),
    "",
    `(Sent from the ${site.name} website contact form)`,
  ].join("\n");

  // Email apps expect CRLF line breaks and %20 (not +) for spaces.
  const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  return { to: site.email, subject, body, href };
}
