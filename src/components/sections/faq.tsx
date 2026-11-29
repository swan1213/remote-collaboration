"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className={`rounded-2xl border bg-white transition-colors duration-300 ${open ? "border-electric-200 shadow-card" : "border-navy-100 hover:border-navy-200"}`}>
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left font-display text-base font-semibold text-navy-900 sm:px-6 sm:text-lg"
        >
          {q}
          <span
            className={`flex size-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
              open ? "rotate-45 bg-electric-600 text-white" : "bg-navy-50 text-navy-600"
            }`}
            aria-hidden="true"
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      {/* Answers stay in the HTML when collapsed, so search engines can read them. */}
      <motion.div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="overflow-hidden"
        inert={!open}
      >
        <p className="px-5 pb-6 text-[15px] leading-relaxed text-navy-600 sm:px-6">{a}</p>
      </motion.div>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const half = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, half), faqs.slice(half)];

  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-gradient-to-b from-navy-50 to-white">
      <div className="container-page">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description={
            <>
              Clear answers to common questions. Can&apos;t find what you need?{" "}
              <a href="#send-message" className="font-semibold text-electric-600 hover:underline">
                Send us a message
              </a>{" "}
              or email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-electric-600 hover:underline">
                {site.email}
              </a>
              .
            </>
          }
        />

        <Reveal className="mt-14 grid items-start gap-4 lg:grid-cols-2">
          {columns.map((col, c) => (
            <div key={c} className="grid gap-4">
              {col.map((f, i) => {
                const index = c * half + i;
                return (
                  <FaqItem key={f.q} q={f.q} a={f.a} open={open === index} onToggle={() => setOpen(open === index ? null : index)} />
                );
              })}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
