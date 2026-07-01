"use client";

import { motion } from "framer-motion";
import {
  Clock,
  MessageSquareText,
  Percent,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { useCountUp } from "./primitives";

type Stat = {
  target?: number;
  display?: string;
  suffix?: string;
  prefix?: string;
  label: string;
  icon: LucideIcon;
  accent: string;
};

const STATS: Stat[] = [
  {
    target: 10000,
    suffix: "+",
    label: "AI Conversations",
    icon: MessageSquareText,
    accent: "from-violet-500 to-indigo-600",
  },
  {
    target: 95,
    suffix: "%",
    label: "Response Rate",
    icon: Percent,
    accent: "from-cyan-500 to-blue-600",
  },
  {
    display: "24/7",
    label: "Availability",
    icon: Clock,
    accent: "from-fuchsia-500 to-pink-600",
  },
  {
    target: 3,
    suffix: "×",
    label: "More Bookings",
    icon: TrendingUp,
    accent: "from-emerald-500 to-teal-600",
  },
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const { ref, value } = useCountUp<HTMLParagraphElement>(stat.target ?? 0);
  const Icon = stat.icon;

  const number = stat.display
    ? stat.display
    : `${stat.prefix ?? ""}${value.toLocaleString()}${stat.suffix ?? ""}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-2xl glass-strong p-6 transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${stat.accent} opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40`}
      />
      <span
        className={`relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${stat.accent} text-white shadow-lg`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <p
        ref={ref}
        className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-[2.75rem]"
      >
        <span className="text-gradient-static">{number}</span>
      </p>
      <p className="mt-1 text-sm font-medium text-slate-400">{stat.label}</p>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-12">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <StatCard key={s.label} stat={s} index={i} />
        ))}
      </div>
    </section>
  );
}
