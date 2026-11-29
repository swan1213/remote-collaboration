import { CalendarDays, Clock, Mail, MapPin } from "lucide-react";
import { contact } from "@/lib/content";
import { site } from "@/lib/site";
import { BookCallButton } from "@/components/booking/book-call-button";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";

export function Contact() {
  const details = [
    {
      icon: Mail,
      label: "Email",
      value: (
        <a href={`mailto:${site.email}`} className="break-all hover:text-electric-600">
          {site.email}
        </a>
      ),
    },
    { icon: MapPin, label: "Location", value: `${site.location.city}, ${site.location.region}, ${site.location.country}` },
    { icon: Clock, label: "Response time", value: site.responseTime },
  ];

  return (
    <section id="send-message" aria-labelledby="contact-title" className="section bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h2 id="contact-title" className="mt-5 text-3xl leading-[1.15] font-bold text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            Have Questions? <span className="text-gradient-dark">We&apos;d Love to Hear From You.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-navy-600">{contact.description}</p>

          <ul className="mt-10 space-y-5">
            {details.map((d) => (
              <li key={d.label} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
                  <d.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">{d.label}</p>
                  <p className="mt-0.5 text-[15px] text-navy-600">{d.value}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl bg-navy-950 p-6 text-white">
            <div className="flex items-center gap-3">
              <CalendarDays className="size-5 text-electric-300" aria-hidden="true" />
              <p className="font-semibold">Prefer to talk it through?</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy-200">
              Book a free 15–30 minute introductory call at a time that suits you.
            </p>
            <BookCallButton size="sm" className="mt-5">
              Book a Call
            </BookCallButton>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[28px] border border-navy-100 bg-white p-6 shadow-[0_30px_80px_-30px_rgb(11_26_61_/_0.3)] sm:p-9">
            <h3 className="text-xl font-semibold text-navy-900">Send us a message</h3>
            <p className="mt-1.5 mb-7 text-sm text-navy-500">All fields are required.</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
