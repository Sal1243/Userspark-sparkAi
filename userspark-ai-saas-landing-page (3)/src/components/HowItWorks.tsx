"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  MessagesSquare,
  Plug,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./primitives";

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    icon: Plug,
    title: "Connect your channels",
    description:
      "Link your website chat, WhatsApp, SMS, and phone number in a few clicks.",
  },
  {
    icon: GraduationCap,
    title: "Train Jessica",
    description:
      "Add your services, pricing, and FAQs. Jessica learns your business instantly.",
  },
  {
    icon: MessagesSquare,
    title: "AI handles conversations",
    description:
      "Jessica replies, qualifies, and nurtures every lead around the clock.",
  },
  {
    icon: CalendarCheck,
    title: "Appointments arrive",
    description:
      "Bookings land straight on your calendar — fully confirmed and reminded.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative scroll-mt-24 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How It Works"
          title={
            <>
              Live in four steps,{" "}
              <span className="text-gradient">not four weeks</span>
            </>
          }
          description="From signup to booked appointments in a single afternoon."
        />

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden lg:block">
            <div className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
                >
                  <div className="relative">
                    <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-600 to-violet-700 text-white shadow-[0_12px_30px_-8px_rgba(124,58,237,0.9)] ring-4 ring-[#06070f]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="absolute -right-2 -top-2 z-20 grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-bold text-violet-700">
                      {i + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-slate-400">
                    {s.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
