import "server-only";
import type { ContactFormValues } from "./contact-schema";
import { site } from "./site";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Remove line breaks so visitor input can never inject extra email headers. */
const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export class EmailConfigError extends Error {}
export class EmailDeliveryError extends Error {}

type Meta = { ip: string; userAgent: string };

/**
 * Sends a contact-form message to the company inbox with Resend (https://resend.com).
 * Uses the REST API directly, so no SDK is needed. The API key is only read on the server.
 */
export async function sendContactEmail(data: Required<ContactFormValues>, meta: Meta) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    throw new EmailConfigError("RESEND_API_KEY and CONTACT_FROM_EMAIL must be set.");
  }

  const fields: [string, string][] = [
    ["Name", data.fullName],
    ["Email", data.email],
    ["Country", data.country],
    ["Subject", data.subject],
  ];

  const subject = `Website message: ${singleLine(data.subject)} (from ${singleLine(data.fullName)})`;

  const text = [
    `New message from the ${site.name} website`,
    "",
    ...fields.map(([k, v]) => `${k}: ${v}`),
    "",
    data.message,
    "",
    "---",
    `Sent ${new Date().toISOString()} · IP ${meta.ip} · ${meta.userAgent}`,
  ].join("\n");

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f4f7fc;font-family:Arial,Helvetica,sans-serif;color:#0b1736">
  <table role="presentation" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e3e9f5">
    <tr><td style="background:#0a1a3f;padding:20px 24px;color:#ffffff;font-size:16px;font-weight:bold">
      New website message · ${escapeHtml(site.name)}
    </td></tr>
    <tr><td style="padding:24px">
      <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px">
        ${fields
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#5b6787;width:90px;vertical-align:top">${k}</td><td style="padding:6px 0;font-weight:600">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <div style="margin-top:20px;padding:16px;background:#f4f7fc;border-radius:8px;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(data.message)}</div>
      <p style="margin-top:20px;font-size:12px;color:#8a94ad">Reply to this email to answer ${escapeHtml(data.fullName)} directly.<br/>IP ${escapeHtml(meta.ip)} · ${escapeHtml(meta.userAgent)}</p>
    </td></tr>
  </table>
</body></html>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: data.email,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new EmailDeliveryError(`Resend responded ${res.status}: ${detail.slice(0, 500)}`);
  }
}
