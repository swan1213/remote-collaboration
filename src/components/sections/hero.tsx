"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { hero } from "@/lib/content";
import { BookCallButton } from "@/components/booking/book-call-button";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { HeroVisual } from "./hero-visual";

const ease = [0.21, 0.47, 0.32, 0.98] as const;
const enter = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-950 pt-[72px] text-white"
    >
      {/* background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgb(51_102_255_/_0.35),transparent_60%),radial-gradient(ellipse_60%_50%_at_0%_100%,rgb(56_189_248_/_0.18),transparent_60%),linear-gradient(180deg,#060f27_0%,#0b1a3d_100%)]" />
      <div className="bg-grid mask-fade absolute inset-0 -z-10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-electric-400/50 to-transparent" />

      <div className="container-page grid items-center gap-12 pt-12 pb-20 sm:pt-16 lg:min-h-[min(calc(100svh-72px),880px)] lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-10 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p
            {...enter(0)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-electric-100 backdrop-blur sm:text-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-glow opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-glow" />
            </span>
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            {...enter(0.1)}
            id="hero-title"
            className="mt-6 text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            Unlock New Opportunities in the <span className="text-gradient">AI Revolution</span>
          </motion.h1>

          <motion.p {...enter(0.2)} className="mt-5 font-display text-xl font-semibold text-electric-200 sm:text-2xl">
            {hero.subtitle}
          </motion.p>

          <motion.div {...enter(0.3)} className="mt-6 space-y-4 text-base leading-relaxed text-navy-200 sm:text-lg">
            {hero.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </motion.div>

          <motion.div {...enter(0.4)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookCallButton size="lg">Book a Free Consultation</BookCallButton>
            <a href="#collaboration" className={buttonClasses({ variant: "glass", size: "lg" })}>
              Explore Collaboration
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.ul {...enter(0.55)} className="mt-10 grid grid-cols-1 gap-x-6 gap-y-3 text-sm text-navy-200 sm:grid-cols-2">
            {hero.highlights.map((h) => (
              <li key={h.label} className="flex items-center gap-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Icon name={h.icon} className="size-3.5 text-electric-300" />
                </span>
                {h.label}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative lg:-mr-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
