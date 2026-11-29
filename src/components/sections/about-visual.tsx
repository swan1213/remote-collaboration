import { Check, Clock, Globe, Mic, MonitorUp, PhoneOff, Sparkles, Star, UserRound, Video } from "lucide-react";

/**
 * An illustration of how collaboration actually works: the Manila team on a video call with
 * collaborators in North America, next to an AI response-evaluation task. Built in code, so it
 * stays sharp at every size and needs no stock photography.
 */

const participants = [
  { role: "Engineering lead", place: "Manila", tone: "from-electric-500 to-electric-700", speaking: true },
  { role: "Project guide", place: "Manila", tone: "from-sky-500 to-electric-600" },
  { role: "Collaborator", place: "United States", tone: "from-indigo-500 to-navy-700" },
  { role: "Collaborator", place: "Canada", tone: "from-cyan-500 to-electric-700" },
];

const criteria = [
  { label: "Accuracy", score: 4 },
  { label: "Helpfulness", score: 5 },
  { label: "Clarity", score: 4 },
];

export function AboutVisual() {
  return (
    <div
      className="relative h-[610px] overflow-hidden rounded-[28px] bg-navy-950 shadow-[0_30px_80px_-30px_rgb(11_26_61_/_0.55)] sm:h-[600px]"
      role="img"
      aria-label="Illustration: our Manila team on a video call with collaborators in the United States and Canada, reviewing an AI response together."
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_80%_10%,rgb(51_102_255_/_0.45),transparent_65%),radial-gradient(ellipse_60%_50%_at_0%_100%,rgb(56_189_248_/_0.22),transparent_65%)]" />
      <div className="bg-grid absolute inset-0 opacity-70" />

      <div aria-hidden="true">
        {/* video call */}
        <div className="absolute top-5 right-5 left-5 rounded-2xl border border-white/15 bg-navy-900/80 p-3.5 shadow-2xl backdrop-blur-xl sm:top-7 sm:right-auto sm:left-7 sm:w-[80%]">
          <div className="flex items-center justify-between px-1">
            <span className="flex items-center gap-2 text-xs font-semibold text-white">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-red-500" />
              </span>
              Collaboration kickoff
            </span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-navy-200">30 min</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {participants.map((p) => (
              <div
                key={`${p.role}-${p.place}`}
                className={`relative flex h-[74px] flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br sm:h-[86px] ${p.tone} ${
                  p.speaking ? "ring-2 ring-glow ring-offset-2 ring-offset-navy-900" : ""
                }`}
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/30 sm:size-10">
                  <UserRound className="size-5 text-white" strokeWidth={1.75} />
                </span>
                <span className="absolute bottom-1.5 left-2 max-w-[calc(100%-1rem)] truncate rounded bg-navy-950/55 px-1.5 py-0.5 text-[9px] font-medium text-white sm:text-[10px]">
                  <span className="hidden sm:inline">{p.role} · </span>
                  {p.place}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-center gap-2">
            {[Mic, Video, MonitorUp].map((Ico, i) => (
              <span key={i} className="flex size-8 items-center justify-center rounded-full bg-white/10 text-navy-100">
                <Ico className="size-3.5" />
              </span>
            ))}
            <span className="flex size-8 items-center justify-center rounded-full bg-red-500 text-white">
              <PhoneOff className="size-3.5" />
            </span>
          </div>
        </div>

        {/* AI response evaluation task */}
        <div className="absolute right-5 bottom-5 w-[82%] animate-float rounded-2xl bg-white p-4 shadow-[0_24px_60px_-20px_rgb(0_0_0_/_0.6)] sm:right-7 sm:bottom-7 sm:w-[64%]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-electric-600 uppercase">
              <Sparkles className="size-3.5" /> AI response review
            </span>
            <span className="text-[10px] font-medium text-navy-400">Task 3 of 10</span>
          </div>
          <div className="mt-3 rounded-lg bg-navy-50 p-2.5">
            <p className="text-[10px] font-semibold text-navy-500">Prompt</p>
            <p className="mt-0.5 text-[11px] leading-snug text-navy-800">&ldquo;Summarize this article in three sentences.&rdquo;</p>
          </div>
          <div className="mt-2 space-y-1.5 rounded-lg border border-navy-100 p-2.5">
            <p className="text-[10px] font-semibold text-navy-500">AI response</p>
            <div className="h-1.5 w-full rounded-full bg-navy-100" />
            <div className="h-1.5 w-11/12 rounded-full bg-navy-100" />
            <div className="h-1.5 w-2/3 rounded-full bg-navy-100" />
          </div>
          <ul className="mt-3 space-y-1.5">
            {criteria.map((c) => (
              <li key={c.label} className="flex items-center justify-between text-[11px] text-navy-700">
                <span className="flex items-center gap-1.5">
                  <Check className="size-3 text-emerald-500" strokeWidth={3} />
                  {c.label}
                </span>
                <span className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`size-3 ${i < c.score ? "fill-amber-400 text-amber-400" : "text-navy-200"}`} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-lg bg-gradient-to-r from-electric-600 to-electric-400 py-1.5 text-center text-[11px] font-semibold text-white">
            Submit review
          </div>
        </div>

        {/* time-zone bridge */}
        <div className="absolute bottom-[42%] left-5 hidden animate-float items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-white shadow-xl backdrop-blur-xl [animation-delay:1.5s] sm:flex sm:left-7">
          <Clock className="size-4 text-glow" />
          <div className="text-[10px] leading-tight">
            <p className="font-semibold">Manila 9:00 PM</p>
            <p className="text-navy-200">New York 8:00 AM</p>
          </div>
        </div>

        {/* remote badge */}
        <div className="absolute bottom-6 left-5 hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xl sm:flex sm:bottom-auto sm:top-[38%] sm:right-7 sm:left-auto">
          <Globe className="size-3.5 text-glow" /> Remote · Flexible
        </div>
      </div>
    </div>
  );
}
