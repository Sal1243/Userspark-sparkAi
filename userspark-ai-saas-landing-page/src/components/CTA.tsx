"use client";

import { motion } from "framer-motion";
import { Calendar, Sparkles, Shield, Zap, CheckCircle2 } from "lucide-react";

interface CTAProps {
  onOpenBooking: () => void;
}

export default function CTA({ onOpenBooking }: CTAProps) {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background neon circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 sm:p-16 text-center shadow-2xl overflow-hidden">
          
          {/* Subtle light bar at the top */}
          <div className="absolute top-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
          
          {/* Tag */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span>Increase Conversions Instantly</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl mx-auto font-sans">
            Ready To Stop{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-purple-400 to-indigo-400">
              Losing Leads?
            </span>
          </h2>

          {/* Subtext */}
          <p className="mt-6 text-sm sm:text-lg text-slate-300 max-w-xl mx-auto font-light leading-relaxed">
            Let Jessica handle conversations while you focus on growing your business. Schedule your free 15-minute automation demo today.
          </p>

          {/* Major Button */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-2xl shadow-xl shadow-purple-950/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <Calendar className="w-5 h-5 text-purple-200 group-hover:scale-115 transition-transform" />
              Book Free Demo
            </button>
            
            <button
              onClick={() => {
                const target = document.querySelector("#funnel");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className="w-full sm:w-auto px-6 py-4 bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white border border-white/5 rounded-2xl text-sm font-semibold transition-all cursor-pointer"
            >
              Calculate Your Savings First
            </button>
          </div>

          {/* Tiny details below CTA */}
          <div className="mt-10 pt-8 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-slate-500 text-xs font-light">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Free Setup Assistant</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span>HIPAA & GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <span>No Credit Card Required</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
