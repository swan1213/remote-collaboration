import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `The terms that apply when you use the ${site.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" updated="November 29, 2026">
      <p>
        These Terms and Conditions apply to your use of this website, operated by {site.legalName} (&quot;{site.name}&quot;,
        &quot;we&quot;, &quot;us&quot;). By using the website you agree to these terms. If you do not agree, please do not
        use the website.
      </p>

      <h2>Purpose of this website</h2>
      <p>
        This website introduces our company and the AI-related collaboration opportunities we may offer. It is for general
        information only. Nothing on this website is an offer of employment, a contract, or a promise that any particular
        opportunity will be available to you.
      </p>

      <h2>No guaranteed opportunities or income</h2>
      <p>
        Eligibility, project availability, compensation and responsibilities depend on individual project arrangements. We
        do not guarantee any opportunity, workload, income or earnings. Any collaboration is governed only by a separate
        written agreement that you review and accept before any work begins.
      </p>

      <h2>No fees</h2>
      <p>
        We do not charge a fee to discuss or take part in collaboration opportunities. If anyone claiming to represent{" "}
        {site.name} asks you for money, do not pay, and please report it to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Do not submit false, misleading or unlawful information through the contact form or booking tool.</li>
        <li>Do not attempt to disrupt, overload or gain unauthorised access to the website or its systems.</li>
        <li>Do not use automated tools to send messages or scrape content from the website.</li>
      </ul>

      <h2>Third-party services</h2>
      <p>
        Bookings are handled by Calendly and are also subject to Calendly&apos;s own terms and privacy policy. Links to other
        websites are provided for convenience; we are not responsible for their content.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The website&apos;s content, design, illustrations and branding belong to {site.legalName} or its licensors.
      </p>

      <h2>Disclaimer and limitation of liability</h2>
      <p>
        The website is provided &quot;as is&quot;. We aim to keep information accurate and up to date but do not guarantee
        that it is complete or error-free. To the extent permitted by law, we are not liable for any loss arising from your
        use of the website or reliance on its content.
      </p>

      <h2>Privacy</h2>
      <p>
        Our <a href="/privacy">Privacy Policy</a> explains how we handle the personal information you share with us.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the Republic of the Philippines, without affecting any rights you have
        under the consumer laws of the country where you live.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. The date at the top of this page shows when they were last changed.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
