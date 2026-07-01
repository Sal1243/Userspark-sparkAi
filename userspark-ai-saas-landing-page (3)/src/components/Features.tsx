"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  Filter,
  MessagesSquare,
  PhoneCall,
  Plug,
  Send,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./primitives";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
};

const FEATURES: Feature[] = [
  {
    icon: PhoneCall,
    title: "AI Voice Agent",
    description:
      "Jessica answers inbound calls in natural voice, books jobs, and never puts a lead on hold.",
    accent: "from-violet-500 to-indigo-600",
  },
  {
    icon: MessagesSquare,
    title: "WhatsApp Automation",
    description:
      "Engage prospects on WhatsApp and SMS the second they reach out, with context-aware replies.",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Booking",
    description:
      "Syncs with your calendar and fills your schedule automatically — no back-and-forth.",
    accent: "from-cyan-500 to-blue-600",
  },
  {
    icon: Plug,
    title: "CRM Integration",
    description:
      "Pushes every contact, note, and booking straight into HubSpot, GoHighLevel, and more.",
    accent: "from-fuchsia-500 to-pink-600",
  },
  {
    icon: Filter,
    title: "Lead Qualification",
    description:
      "Scores and segments every conversation so your team only talks to ready-to-buy leads.",
    accent: "from-amber-500 to-orange-600",
  },
  {
    icon: Send,
    title: "Automated Follow Ups",
    description:
      "Re-engages cold leads with smart sequences until they convert — or hand off to a human.",
    accent: "from-rose-500 to-red-600",
  },
];

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Features"
          title={
            <>
              Everything you need to{" "}
              <span className="text-gradient">never miss a lead</span>
            </>
          }
          description="One AI workforce that handles the entire front office — from first hello to booked appointment."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl glass-strong p-6"
              >
                {/* hover glow */}
                <div
                  className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${f.accent} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20`}
                />
                {/* top border line on hover */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex items-start justify-between">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${f.accent} text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </div>

                <h3 className="relative mt-5 text-lg font-semibold text-white">
                  {f.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-400">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
