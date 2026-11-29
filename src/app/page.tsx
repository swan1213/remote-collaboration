import { faqs } from "@/lib/content";
import { site } from "@/lib/site";
import { About } from "@/components/sections/about";
import { BookCall } from "@/components/sections/book-call";
import { Collaboration } from "@/components/sections/collaboration";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Navbar } from "@/components/sections/navbar";
import { WhyUs } from "@/components/sections/why-us";

/** Structured data so search engines understand the organisation and the FAQ. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      email: site.email,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Taguig",
        addressRegion: site.location.region,
        addressCountry: site.location.countryCode,
      },
      areaServed: ["US", "CA"],
      sameAs: Object.values(site.social).filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Collaboration />
        <HowItWorks />
        <WhyUs />
        <BookCall />
        <Contact />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
