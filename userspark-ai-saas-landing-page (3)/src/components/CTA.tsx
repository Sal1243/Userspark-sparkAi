"use client";

import { motion } from "framer-motion";
import { CalendarCheck, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { CtaButton } from "./CtaButton";
import { JessicaAvatar } from "./JessicaAvatar";

export function CTA() {
  return (
    <section id="book" className="relative scroll-mt-24 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] glass-strong px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          {/* decorative glows */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.4]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 0%, rgba(124,58,237,0.25), transparent 60%)",
            }}
          />
          {/* rotating ring decoration */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />

          <div className="relative">
            <div className="flex justify-center">
              <JessicaAvatar size={72} />
            </div>

            <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-violet-500/15 px-3.5 py-1.5 text-xs font-medium text-violet-200 ring-1 ring-violet-400/30">
              <Sparkles className="h-3.5 w-3.5" /> Your AI sales assistant is
              ready
            </span>

            <h2 className="mx-auto mt-6 max-w-2xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl">
              Ready To{" "}
              <span className="text-gradient">Stop Losing Leads?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
              Let Jessica handle conversations while you focus on growing your
              business. Book a free demo and see your automation opportunity in
              minutes.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <CtaButton variant="primary" className="px-8 py-4 text-base">
                Book Free Demo
              </CtaButton>
              <span className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                No credit card required
              </span>
            </div>

            <div className="mx-auto mt-10 flex max-w-md flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-violet-400" /> Live in under a
                day
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarCheck className="h-3.5 w-3.5 text-violet-400" />{" "}
                Auto-booked appointments
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-violet-400" /> 24/7
                coverage
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
