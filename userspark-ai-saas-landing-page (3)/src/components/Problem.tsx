"use client";

import { motion } from "framer-motion";
import { Check, Clock4, Sparkles, X } from "lucide-react";
import { CtaButton } from "./CtaButton";
import { Reveal, SectionHeading } from "./primitives";

const WITHOUT = [
  "Missed calls after hours",
  "Slow, hours-late replies",
  "Leads slipping to competitors",
  "Manual, inconsistent follow-ups",
];

const WITH = [
  "Instant replies in seconds",
  "AI lead qualification on autopilot",
  "Automatic appointment booking",
  "More revenue from every lead",
];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const rowVariants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export function Problem() {
  return (
    <section id="problem" className="relative scroll-mt-24 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Problem"
          title={
            <>
              Leads don&apos;t wait.{" "}
              <span className="text-gradient">Neither should you.</span>
            </>
          }
          description="Every missed conversation is revenue walking out the door. Here's what changes the moment Jessica joins your team."
        />

        <div className="relative mt-14 grid gap-6 lg:grid-cols-2">
          {/* VS badge */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <span className="grid h-14 w-14 place-items-center rounded-full glass-strong text-sm font-bold text-slate-300 shadow-xl">
              VS
            </span>
          </div>

          {/* Without */}
          <Reveal>
            <motion.div
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="h-full rounded-3xl glass p-7 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20">
                  <Clock4 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-lg font-semibold text-white">
                    Without Userspark
                  </p>
                  <p className="text-xs text-slate-500">The old way</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {WITHOUT.map((t) => (
                  <motion.li
                    key={t}
                    variants={rowVariants}
                    className="flex items-center gap-3 text-slate-400"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20">
                      <X className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-[15px] line-through decoration-rose-500/30">
                      {t}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </Reveal>

          {/* With */}
          <Reveal delay={0.1}>
            <motion.div
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="relative h-full overflow-hidden rounded-3xl p-7 sm:p-8"
            >
              {/* gradient border / glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600/30 via-indigo-600/15 to-cyan-500/20" />
              <div className="absolute inset-0 rounded-3xl border border-violet-400/30" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/30 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-[0_8px_24px_-6px_rgba(124,58,237,0.9)]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-white">
                      With Userspark
                    </p>
                    <p className="text-xs text-violet-200/70">
                      Powered by Jessica
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {WITH.map((t) => (
                    <motion.li
                      key={t}
                      variants={rowVariants}
                      className="flex items-center gap-3 text-white"
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-[15px] font-medium">{t}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <CtaButton variant="primary" className="w-full sm:w-auto">
                    Get Jessica on your team
                  </CtaButton>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
