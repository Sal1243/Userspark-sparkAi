"use client";

import { motion } from "framer-motion";
import { MessageSquare, ThumbsUp, Clock, CalendarRange } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      value: "10,000+",
      label: "AI Conversations",
      desc: "Conducted entirely with zero human intervention",
      icon: MessageSquare,
      color: "from-purple-500 to-indigo-500",
      glow: "rgba(168, 85, 247, 0.15)",
    },
    {
      value: "95%",
      label: "Response Rate",
      desc: "Within 2.4 seconds across all communication channels",
      icon: ThumbsUp,
      color: "from-indigo-500 to-cyan-500",
      glow: "rgba(99, 102, 241, 0.15)",
    },
    {
      value: "24/7",
      label: "Availability",
      desc: "Capturing leads while your competitors sleep",
      icon: Clock,
      color: "from-cyan-500 to-emerald-500",
      glow: "rgba(6, 182, 212, 0.15)",
    },
    {
      value: "3x",
      label: "More Bookings",
      desc: "Average conversion increase on cold website traffic",
      icon: CalendarRange,
      color: "from-pink-500 to-purple-500",
      glow: "rgba(236, 72, 153, 0.15)",
    },
  ];

  return (
    <section className="relative py-16 bg-slate-950 border-y border-white/5">
      {/* Background glow lines */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-32 bg-purple-500/5 blur-[80px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-32 bg-indigo-500/5 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group rounded-2xl p-6 bg-slate-900/40 border border-white/5 backdrop-blur-sm hover:border-white/10 transition-all duration-300 shadow-xl overflow-hidden"
              >
                {/* Background Hover Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${stat.glow}, transparent 65%)`,
                  }}
                />

                <div className="flex items-center justify-between mb-4">
                  <span className={`text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r ${stat.color} tracking-tight font-sans`}>
                    {stat.value}
                  </span>
                  <div className={`p-2.5 rounded-xl bg-white/5 group-hover:bg-white/10 text-slate-300 transition-all`}>
                    <Icon className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors duration-200">
                  {stat.label}
                </h3>
                
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
