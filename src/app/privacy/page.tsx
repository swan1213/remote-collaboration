import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects the personal information you share through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="November 29, 2026">
      <p>
        This Privacy Policy explains how {site.legalName} (&quot;{site.name}&quot;, &quot;we&quot;, &quot;us&quot;) collects,
        uses and protects personal information when you visit this website, send us a message or book a call. We handle
        personal information in line with the Philippine Data Privacy Act of 2012 (Republic Act No. 10173) and other laws
        that apply to us.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Contact form:</strong> your full name, email address, country, subject and message.
        </li>
        <li>
          <strong>Booking a call:</strong> the details you enter in our scheduling tool (Calendly), such as your name, email
          address, chosen time, time zone and any notes you add.
        </li>
        <li>
          <strong>Technical information:</strong> your IP address and browser details, used briefly to prevent spam and abuse
          of the contact form.
        </li>
      </ul>
      <p>We do not ask for, and you should not send us, passwords, payment details or government identification numbers through this website.</p>

      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your message and answer your questions.</li>
        <li>To arrange and hold the calls you book with us.</li>
        <li>To discuss potential collaboration opportunities you have asked about.</li>
        <li>To protect this website against spam, fraud and abuse.</li>
      </ul>
      <p>We do not sell your personal information, and we do not use it for unrelated marketing.</p>

      <h2>Service providers</h2>
      <p>
        We use trusted providers to run this website: Calendly for scheduling, Resend for delivering contact-form emails to
        our inbox, and our website hosting provider. If spam protection is enabled, Cloudflare Turnstile checks that form
        submissions come from people. These providers process information on our behalf and under their own privacy and
        security commitments. Some of them may process information outside the Philippines, including in the United States.
      </p>

      <h2>Cookies</h2>
      <p>
        This website does not use advertising or analytics cookies of its own. The embedded Calendly scheduler and the
        optional Cloudflare Turnstile check may set cookies that are necessary for them to work.
      </p>

      <h2>How long we keep information</h2>
      <p>
        We keep messages and booking details only for as long as needed to respond to you and manage any resulting
        conversation, or as required by law. Technical data used for spam prevention is kept only briefly.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to access, correct or delete the personal information we hold about you, or object to how we use it. To
        make a request, email us at <a href={`mailto:${site.email}`}>{site.email}</a>. You also have the right to lodge a
        complaint with the National Privacy Commission of the Philippines.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable technical and organisational measures to protect personal information, including encrypted
        connections (HTTPS) and restricted access to our inbox. No method of transmission over the internet is completely
        secure, but we work to protect your information.
      </p>

      <h2>Children</h2>
      <p>This website is intended for adults. We do not knowingly collect personal information from anyone under 18.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top of this page shows when it was last changed.</p>

      <h2>Contact</h2>
      <p>
        {site.legalName}, {site.location.city}, {site.location.region}, {site.location.country}.<br />
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </LegalPage>
  );
}
