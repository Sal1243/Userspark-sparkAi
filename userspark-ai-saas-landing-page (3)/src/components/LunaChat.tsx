"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  Check,
  DollarSign,
  PhoneIncoming,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CtaButton } from "./CtaButton";
import { JessicaAvatar } from "./JessicaAvatar";
import { Reveal } from "./primitives";

const STEPS = [
  {
    q: "What business are you in?",
    options: ["Roofing", "Real Estate", "Dental", "Agency", "Other"],
  },
  {
    q: "How many leads do you get monthly?",
    options: ["0-50", "50-200", "200-500", "500+"],
  },
  {
    q: "What is your biggest problem?",
    options: ["Missed calls", "No follow-up", "Low conversions", "Manual work"],
  },
] as const;

const LEADS_VALUE: Record<string, number> = {
  "0-50": 18,
  "50-200": 90,
  "200-500": 260,
  "500+": 650,
};

const TICKET: Record<string, number> = {
  Roofing: 4500,
  "Real Estate": 3000,
  Dental: 900,
  Agency: 1200,
  Other: 1500,
};

export function LunaChat() {
  const [step, setStep] = useState(0); // 0..2 questions, 3 = result
  const [answers, setAnswers] = useState<(string | null)[]>([null, null, null]);
  const [pending, setPending] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const done = step >= STEPS.length;

  useEffect(() => {
    bodyRef.current?.scrollTo({
      top: bodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [step, pending]);

  const handleAnswer = (opt: string) => {
    if (pending) return;
    setPending(true);
    const next = [...answers];
    next[step] = opt;
    setAnswers(next);
    setTimeout(() => {
      setStep((s) => s + 1);
      setPending(false);
    }, 420);
  };

  const restart = () => {
    setAnswers([null, null, null]);
    setStep(0);
    setPending(false);
  };

  const leads = answers[1] ?? "0-50";
  const business = answers[0] ?? "Other";
  const recoverable = LEADS_VALUE[leads] ?? 60;
  const extraBookings = Math.round(recoverable * 0.42);
  const ticket = TICKET[business] ?? 1500;
  const revenue = extraBookings * ticket;

  return (
    <section id="funnel" className="relative scroll-mt-24 px-5 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left copy */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-violet-200/80">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_2px_rgba(167,139,250,0.8)]" />
              Try it now
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
              See your{" "}
              <span className="text-gradient">automation opportunity</span> in 3
              taps
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg">
              Answer three quick questions and Jessica will estimate how many
              leads and bookings you could recover every month — on autopilot.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-6 grid gap-3">
              {[
                "Personalized to your business",
                "Instant, data-backed estimate",
                "No signup required to see results",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-slate-300">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-sm">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right chat */}
        <Reveal delay={0.1}>
          <div className="relative">
            <div className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_70%_30%,rgba(124,58,237,0.3),transparent_60%)] blur-2xl" />
            <div className="overflow-hidden rounded-[1.75rem] glass-strong shadow-[0_40px_120px_-30px_rgba(124,58,237,0.6)]">
              {/* header */}
              <div className="flex items-center gap-3 border-b border-white/5 bg-white/[0.03] px-5 py-4">
                <JessicaAvatar size={42} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">Jessica</p>
                  <p className="text-xs text-violet-200/70">
                    Opportunity Calculator
                  </p>
                </div>
                {/* progress */}
                <div className="flex items-center gap-1.5">
                  {STEPS.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        done || i < step
                          ? "w-6 bg-violet-400"
                          : i === step
                          ? "w-6 bg-violet-400/40"
                          : "w-3 bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* body */}
              <div
                ref={bodyRef}
                className="no-scrollbar flex h-[360px] flex-col gap-3 overflow-y-auto px-5 py-5"
              >
                {/* greeting */}
                <Bubble sender="jessica">
                  Hey 👋 Let&apos;s find your automation opportunity — it takes 10
                  seconds.
                </Bubble>

                {/* completed steps */}
                {STEPS.slice(0, Math.min(step, STEPS.length)).map((s, i) => (
                  <div key={i}>
                    <Bubble sender="jessica">{s.q}</Bubble>
                    <Bubble sender="user">{answers[i]}</Bubble>
                  </div>
                ))}

                {/* result */}
                {done ? (
                  <ResultCard
                    recoverable={recoverable}
                    extraBookings={extraBookings}
                    revenue={revenue}
                  />
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Bubble sender="jessica">{STEPS[step].q}</Bubble>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {STEPS[step].options.map((opt) => (
                          <motion.button
                            key={opt}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            disabled={pending}
                            onClick={() => handleAnswer(opt)}
                            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white disabled:opacity-60"
                          >
                            {opt}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}

                {pending ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-3">
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-300" />
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-300" />
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-300" />
                    </div>
                  </motion.div>
                ) : null}
              </div>

              {/* footer */}
              <div className="flex items-center justify-between border-t border-white/5 px-5 py-3.5">
                <button
                  onClick={restart}
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Start over
                </button>
                <span className="text-xs text-slate-500">
                  Step {Math.min(step + 1, STEPS.length)} of {STEPS.length}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Bubble({
  sender,
  children,
}: {
  sender: "jessica" | "user";
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex ${sender === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
          sender === "user"
            ? "rounded-br-md bg-white/10 text-white"
            : "rounded-bl-md bg-gradient-to-br from-violet-600/90 to-indigo-600/90 text-white shadow-[0_8px_24px_-10px_rgba(124,58,237,0.9)]"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}

function ResultCard({
  recoverable,
  extraBookings,
  revenue,
}: {
  recoverable: number;
  extraBookings: number;
  revenue: number;
}) {
  const metrics = [
    {
      icon: PhoneIncoming,
      label: "Recoverable leads / mo",
      value: `${recoverable}`,
      accent: "text-cyan-300",
    },
    {
      icon: CalendarCheck,
      label: "Extra bookings / mo",
      value: `${extraBookings}`,
      accent: "text-emerald-300",
    },
    {
      icon: DollarSign,
      label: "Revenue opportunity",
      value: `$${revenue.toLocaleString()}`,
      accent: "text-violet-300",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-600/20 via-indigo-600/10 to-cyan-500/10 p-5"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-violet-500/30 blur-2xl" />
      <div className="relative flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
          <Target className="h-4 w-4" />
        </span>
        <p className="text-sm font-semibold text-white">
          Jessica calculated your automation opportunity
        </p>
      </div>

      <div className="relative mt-4 grid grid-cols-3 gap-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10"
            >
              <Icon className={`h-4 w-4 ${m.accent}`} />
              <p className="mt-2 text-lg font-bold text-white sm:text-xl">
                {m.value}
              </p>
              <p className="text-[10px] leading-tight text-slate-400">
                {m.label}
              </p>
            </div>
          );
        })}
      </div>

      <div className="relative mt-4 flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300 ring-1 ring-emerald-400/20">
        <TrendingUp className="h-3.5 w-3.5" />
        Jessica can capture these automatically — 24/7.
      </div>

      <div className="relative mt-4">
        <CtaButton variant="primary" className="w-full">
          Book Your Demo
        </CtaButton>
      </div>
    </motion.div>
  );
}
