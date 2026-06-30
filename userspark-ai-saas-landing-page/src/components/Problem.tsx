"use client";

import { motion } from "framer-motion";
import { XCircle, CheckCircle2, TrendingDown, TrendingUp, AlertTriangle, Sparkles } from "lucide-react";

export default function Problem() {
  const painPoints = [
    { title: "Missed calls", desc: "62% of calls to small-medium businesses go unanswered, leaving money on the table." },
    { title: "Slow response", desc: "Leads cold down by 10x if not contacted within 5 minutes. Manual team cannot keep up." },
    { title: "Lost customers", desc: "Frustrated prospects immediately click back and go directly to your closest competitor." },
    { title: "Manual follow ups", desc: "Wasting hours typing repetitive texts or emails manually instead of closing high-ticket deals." },
  ];

  const valueProps = [
    { title: "Instant replies", desc: "Jessica replies to SMS, WhatsApp, and Web inquiries in under 5 seconds 24/7/365." },
    { title: "AI qualification", desc: "Automatically filters window shoppers and identifies high-value buyers with smart questions." },
    { title: "Automatic booking", desc: "Syncs directly with your Cal.com, Calendly, or Google Calendar to schedule live meetings instantly." },
    { title: "More revenue", desc: "Capture 100% of pipeline opportunities and skyrocket conversions by 3x on complete auto-pilot." },
  ];

  return (
    <section id="solutions" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-tr from-purple-900/10 to-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold tracking-wider uppercase mb-3"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>The Silent Pipeline Killer</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans"
          >
            Is Your Sales Process Bleeding Leads?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-400 font-light"
          >
            The old way of manual sales follow-up is slow, expensive, and error-prone. See how Userspark transforms your lead funnel.
          </motion.p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Column 1: Without Userspark */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-red-500/20 bg-slate-900/20 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-red-500/30 transition-all duration-300"
          >
            {/* Glowing top line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600/0 via-red-600/40 to-red-600/0" />

            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-6">
                <div>
                  <span className="text-[10px] tracking-wider uppercase font-semibold text-red-500">Traditional Funnel</span>
                  <h3 className="text-xl font-bold text-slate-300 mt-1">Without Userspark</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400">
                  <TrendingDown className="w-6 h-6" />
                </div>
              </div>

              <div className="space-y-6">
                {painPoints.map((pain) => (
                  <div key={pain.title} className="flex gap-3">
                    <XCircle className="w-5.5 h-5.5 text-red-500/80 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200">{pain.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{pain.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 bg-red-500/5 -mx-8 -mb-8 p-6 flex items-center justify-center gap-2">
              <span className="text-xs text-red-400 font-bold uppercase tracking-widest text-center">
                Outcome: Lost revenue & expensive overhead
              </span>
            </div>
          </motion.div>

          {/* Column 2: With Userspark */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-emerald-500/30 bg-slate-900/60 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500/40 transition-all duration-300 shadow-2xl shadow-indigo-950/20"
          >
            {/* Glowing top line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl" />

            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-6">
                <div>
                  <span className="text-[10px] tracking-wider uppercase font-bold text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 animate-pulse" /> AI Automation Powered
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">With Userspark</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-6 h-6 animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
              </div>

              <div className="space-y-6">
                {valueProps.map((val) => (
                  <div key={val.title} className="flex gap-3">
                    <CheckCircle2 className="w-5.5 h-5.5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">{val.title}</h4>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed font-light">{val.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 -mx-8 -mb-8 p-6 flex items-center justify-center gap-2">
              <span className="text-xs text-emerald-300 font-bold uppercase tracking-widest text-center flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Outcome: 100% lead capture & 3x sales growth
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
