import { Mail } from "lucide-react";
import { finalCta } from "@/lib/content";
import { BookCallButton } from "@/components/booking/book-call-button";
import { buttonClasses } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="bg-white px-4 pb-20 sm:px-6 sm:pb-24 lg:pb-28">
      <Reveal className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-navy-950 px-6 py-20 text-center text-white sm:px-12 sm:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_80%_at_50%_120%,rgb(51_102_255_/_0.65),transparent_70%),radial-gradient(ellipse_40%_50%_at_0%_0%,rgb(56_189_248_/_0.25),transparent_70%),radial-gradient(ellipse_40%_50%_at_100%_0%,rgb(31_79_240_/_0.35),transparent_70%)]" />
        <div className="bg-grid mask-fade absolute inset-0 -z-10" />
        {/* orbit rings */}
        <svg className="absolute top-1/2 left-1/2 -z-10 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-40" viewBox="0 0 900 900" aria-hidden="true">
          <circle cx="450" cy="450" r="250" fill="none" stroke="rgb(255 255 255 / 0.15)" />
          <circle cx="450" cy="450" r="350" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeDasharray="3 9" />
          <circle cx="450" cy="450" r="440" fill="none" stroke="rgb(255 255 255 / 0.06)" />
          <circle cx="200" cy="450" r="5" fill="#5b8cff" />
          <circle cx="700" cy="450" r="5" fill="#38bdf8" />
          <circle cx="450" cy="100" r="4" fill="#8eb5ff" />
          <circle cx="203" cy="203" r="3" fill="#38bdf8" />
          <circle cx="697" cy="697" r="3" fill="#5b8cff" />
        </svg>

        <h2 id="final-cta-title" className="mx-auto max-w-3xl text-3xl leading-[1.12] font-extrabold sm:text-5xl lg:text-[3.5rem]">
          Let&apos;s Build New Opportunities <span className="text-gradient">Together.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">{finalCta.description}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BookCallButton size="lg" className="w-full sm:w-auto">
            Book a Call
          </BookCallButton>
          <a href="#send-message" className={buttonClasses({ variant: "glass", size: "lg", className: "w-full sm:w-auto" })}>
            <Mail className="size-[1.1em]" aria-hidden="true" />
            Send Us a Message
          </a>
        </div>
      </Reveal>
    </section>
  );
}
