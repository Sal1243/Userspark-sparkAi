"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  Filter,
  MessagesSquare,
  PhoneCall,
  Send,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

/* area chart data */
const POINTS = [18, 26, 22, 34, 30, 44, 40, 58];
const W = 320;
const H = 120;
const MAX = Math.max(...POINTS);
const linePath =
  "M " +
  POINTS.map(
    (p, i) =>
      `${(i / (POINTS.length - 1)) * W},${H - (p / MAX) * (H - 16) - 8}`
  ).join(" L ");
const areaPath = `${linePath} L ${W},${H} L 0,${H} Z`;

function KpiTile({
  icon: Icon,
  label,
  value,
  delta,
  accent,
  delay,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  delta: string;
  accent: string;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="flex h-full flex-col justify-between rounded-2xl glass p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <span
            className={`grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${accent} text-white shadow`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
            <TrendingUp className="h-3 w-3" /> {delta}
          </span>
        </div>
        <div className="mt-4">
          <p className="text-2xl font-semibold leading-none text-white">
            {value}
          </p>
          <p className="mt-1.5 text-xs text-slate-400">{label}</p>
        </div>
      </div>
    </Reveal>
  );
}

const ACTIVITY: {
  icon: LucideIcon;
  text: string;
  time: string;
  color: string;
}[] = [
  {
    icon: PhoneCall,
    text: "Call answered · Roofing lead",
    time: "2m",
    color: "text-emerald-300 bg-emerald-500/10 ring-emerald-400/20",
  },
  {
    icon: CalendarCheck,
    text: "Appointment booked · 2:00 PM",
    time: "6m",
    color: "text-violet-300 bg-violet-500/10 ring-violet-400/20",
  },
  {
    icon: Filter,
    text: "Lead qualified · Hot 🔥",
    time: "12m",
    color: "text-cyan-300 bg-cyan-500/10 ring-cyan-400/20",
  },
  {
    icon: MessagesSquare,
    text: "WhatsApp reply sent",
    time: "18m",
    color: "text-amber-300 bg-amber-500/10 ring-amber-400/20",
  },
  {
    icon: Send,
    text: "Follow-up sequence started",
    time: "25m",
    color: "text-rose-300 bg-rose-500/10 ring-rose-400/20",
  },
];

export function Dashboard() {
  return (
    <section className="relative px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Dashboard"
          title={
            <>
              Your AI command center,{" "}
              <span className="text-gradient">in real time</span>
            </>
          }
          description="Watch every conversation, booking, and dollar roll in from one beautiful dashboard."
        />

        <Reveal delay={0.1} className="mt-14">
          <div className="relative overflow-hidden rounded-3xl glass-strong p-3 shadow-[0_40px_120px_-40px_rgba(124,58,237,0.6)] sm:p-4">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />

            {/* window bar */}
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <p className="hidden text-xs text-slate-500 sm:block">
                app.userspark.ai
              </p>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 ring-1 ring-emerald-400/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Jessica online
              </span>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 gap-3 p-1 lg:grid-cols-4">
              <KpiTile
                icon={PhoneCall}
                label="Calls handled"
                value="1,284"
                delta="+18%"
                accent="from-violet-500 to-indigo-600"
                delay={0}
              />
              <KpiTile
                icon={MessagesSquare}
                label="Messages sent"
                value="3,920"
                delta="+24%"
                accent="from-emerald-500 to-teal-600"
                delay={0.05}
              />
              <KpiTile
                icon={CalendarCheck}
                label="Appointments"
                value="412"
                delta="+41%"
                accent="from-cyan-500 to-blue-600"
                delay={0.1}
              />
              <KpiTile
                icon={TrendingUp}
                label="Conversion rate"
                value="32.5%"
                delta="+9.2%"
                accent="from-fuchsia-500 to-pink-600"
                delay={0.15}
              />
            </div>

            {/* chart + feed */}
            <div className="grid gap-3 p-1 lg:grid-cols-3">
              {/* chart */}
              <div className="rounded-2xl glass p-5 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Conversations
                    </p>
                    <p className="text-xs text-slate-500">Last 8 weeks</p>
                  </div>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-2 w-2 rounded-full bg-violet-400" />
                      Jessica
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      Manual
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <svg
                    viewBox={`0 0 ${W} ${H}`}
                    className="h-32 w-full"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient
                        id="areaFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#8b5cf6"
                          stopOpacity="0.5"
                        />
                        <stop
                          offset="100%"
                          stopColor="#8b5cf6"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d={areaPath}
                      fill="url(#areaFill)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                    <motion.path
                      d={linePath}
                      fill="none"
                      stroke="#a78bfa"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: "easeInOut" }}
                    />
                    {POINTS.map((p, i) => (
                      <motion.circle
                        key={i}
                        cx={(i / (POINTS.length - 1)) * W}
                        cy={H - (p / MAX) * (H - 16) - 8}
                        r={3}
                        fill="#0b0e1d"
                        stroke="#a78bfa"
                        strokeWidth={2}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 + i * 0.08 }}
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {/* revenue + feed */}
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-600/20 to-indigo-600/10 p-5">
                  <p className="text-xs text-slate-400">Revenue influenced</p>
                  <p className="mt-1 text-3xl font-bold text-white">$184,920</p>
                  <div className="mt-3 flex items-center gap-1 text-xs text-emerald-300">
                    <ArrowUpRight className="h-3.5 w-3.5" /> +3.1× vs. last month
                  </div>
                  {/* mini bars */}
                  <div className="mt-4 flex h-10 items-end gap-1">
                    {[40, 55, 48, 70, 62, 88, 100].map((h, i) => (
                      <motion.span
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.06 }}
                        className="flex-1 rounded-t bg-gradient-to-t from-violet-500/40 to-violet-400"
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl glass p-4">
                  <p className="px-1 text-xs font-semibold text-white">
                    Live activity
                  </p>
                  <div className="mt-2 space-y-1">
                    {ACTIVITY.map((a, i) => {
                      const Icon = a.icon;
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.08 }}
                          className="flex items-center gap-2.5 rounded-lg px-1 py-1.5"
                        >
                          <span
                            className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ring-1 ${a.color}`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <p className="flex-1 truncate text-xs text-slate-300">
                            {a.text}
                          </p>
                          <span className="text-[10px] text-slate-500">
                            {a.time}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
