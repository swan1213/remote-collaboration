"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Check, Globe, Star, UserCheck } from "lucide-react";

/** Node positions on a 400×400 canvas for the neural-network illustration. */
const nodes = [
  [200, 200],
  [110, 120], [290, 110], [320, 230], [250, 320], [120, 290], [70, 200],
  [200, 50], [360, 150], [345, 320], [170, 370], [40, 300], [50, 90],
] as const;

const links: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 7], [2, 7], [2, 8], [3, 8], [3, 9], [4, 9], [4, 10], [5, 10], [5, 11], [6, 11], [6, 12], [1, 12],
  [1, 2], [3, 4], [5, 6],
];

const float = (delay: number, distance = 10) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration: 7, repeat: Infinity, ease: "easeInOut" as const, delay },
});

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden="true">
      {/* glow */}
      <div className="absolute inset-[12%] rounded-full bg-electric-500/30 blur-3xl animate-pulse-slow" />
      <div className="absolute inset-[30%] rounded-full bg-glow/30 blur-2xl" />

      {/* network */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 size-full"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      >
        <defs>
          <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8eb5ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0.25" />
          </linearGradient>
          <radialGradient id="hv-node">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#5b8cff" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="175" fill="none" stroke="rgb(255 255 255 / 0.06)" />
        <circle cx="200" cy="200" r="120" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeDasharray="2 6" />
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="url(#hv-line)"
            strokeWidth="1.2"
          />
        ))}
        {/* data pulses travelling along a few links */}
        {[0, 2, 4, 7, 11, 15].map((li, i) => {
          const [a, b] = links[li];
          return (
            <motion.circle
              key={li}
              r="2.6"
              fill="#7dd3fc"
              initial={{ cx: nodes[a][0], cy: nodes[a][1], opacity: 0 }}
              animate={{ cx: [nodes[a][0], nodes[b][0]], cy: [nodes[a][1], nodes[b][1]], opacity: [0, 1, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.55, ease: "easeInOut" }}
            />
          );
        })}
        {nodes.slice(1).map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i < 6 ? 9 : 6} fill="rgb(91 140 255 / 0.18)" />
            <circle cx={x} cy={y} r={i < 6 ? 4.5 : 3} fill="url(#hv-node)" />
          </g>
        ))}
      </motion.svg>

      {/* core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 120, damping: 14 }}
          className="relative flex size-24 items-center justify-center rounded-[28px] border border-white/25 bg-gradient-to-br from-electric-400 to-electric-700 shadow-[0_0_60px_rgb(51_102_255_/_0.7)] sm:size-28"
        >
          <BrainCircuit className="size-11 text-white sm:size-12" strokeWidth={1.5} />
          <span className="absolute inset-0 rounded-[28px] ring-1 ring-white/30 ring-inset" />
        </motion.div>
      </div>

      {/* response evaluation card */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.55, duration: 0.7 }}
        className="absolute top-[4%] left-0 w-[58%] sm:left-[-4%] sm:w-[52%]"
      >
        <motion.div {...float(0)} className="rounded-2xl border border-white/15 bg-navy-900/70 p-4 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider text-electric-200 uppercase">Response review</span>
            <span className="flex gap-0.5 text-amber-300">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3 fill-current" />
              ))}
            </span>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="h-2 w-full rounded-full bg-white/15" />
            <div className="h-2 w-4/5 rounded-full bg-white/15" />
            <div className="h-2 w-3/5 rounded-full bg-white/10" />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Accurate", "Helpful", "Clear"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                <Check className="size-2.5" strokeWidth={3} /> {t}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* image labeling card */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.75, duration: 0.7 }}
        className="absolute right-0 bottom-[6%] w-[50%] sm:right-[-4%] sm:w-[44%]"
      >
        <motion.div {...float(1.5, 12)} className="rounded-2xl border border-white/15 bg-navy-900/70 p-3.5 shadow-2xl backdrop-blur-xl">
          <span className="text-[11px] font-semibold tracking-wider text-electric-200 uppercase">Image labeling</span>
          <div className="relative mt-2.5 h-20 overflow-hidden rounded-lg bg-gradient-to-br from-sky-400/40 via-electric-500/30 to-navy-700">
            <div className="absolute bottom-0 left-[12%] h-10 w-8 rounded-t-md bg-white/25" />
            <div className="absolute bottom-0 left-[38%] h-14 w-10 rounded-t-md bg-white/30" />
            <div className="absolute bottom-0 left-[66%] h-8 w-9 rounded-t-md bg-white/20" />
            <div className="absolute bottom-1 left-[34%] h-[60px] w-[52px] rounded border-2 border-dashed border-glow">
              <span className="absolute -top-2.5 left-0 rounded bg-glow px-1 text-[8px] font-bold text-navy-950">Building</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* chips */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.95 }}
        className="absolute top-[16%] right-[2%]"
      >
        <motion.div {...float(0.8, 8)} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white shadow-xl backdrop-blur-xl">
          <Globe className="size-3.5 text-glow" /> Manila ⇄ North America
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-[20%] left-[2%]"
      >
        <motion.div {...float(2.2, 8)} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white shadow-xl backdrop-blur-xl">
          <UserCheck className="size-3.5 text-emerald-300" /> No coding required
        </motion.div>
      </motion.div>
    </div>
  );
}
