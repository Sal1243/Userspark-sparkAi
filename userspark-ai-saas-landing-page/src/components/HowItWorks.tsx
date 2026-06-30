"use client";

import { motion } from "framer-motion";
import { Link, GraduationCap, Bot, Sparkles, Calendar, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Connect your channels",
      desc: "Connect your existing phone number, website widget, Facebook page, or WhatsApp Business account in under 3 minutes. No coding required.",
      icon: Link,
      glow: "from-blue-600 to-indigo-600",
    },
    {
      num: "02",
      title: "Train Jessica",
      desc: "Simply paste your website link, upload your PDF guidelines, or paste past conversation logs. Jessica analyzes and learns your business rules instantly.",
      icon: GraduationCap,
      glow: "from-purple-600 to-indigo-600",
    },
    {
      num: "03",
      title: "AI handles conversations",
      desc: "Jessica answers complex inquiries, solves support issues, and qualifies every inbound visitor using natural, personalized conversation strategies.",
      icon: Bot,
      glow: "from-purple-600 to-pink-600",
    },
    {
      num: "04",
      title: "Appointments arrive",
      desc: "Qualified, high-intent prospects are automatically booked into your calendar. Enjoy waking up to clean, booked slots in your calendar.",
      icon: Calendar,
      glow: "from-pink-600 to-rose-600",
    },
  ];

  return (
    <section id="how-it-works" className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background spotlights */}
      <div className="absolute top-[30%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[30%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
            The Deployment Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Deploy Your AI Employee In 4 Simple Steps
          </h2>
          <p className="mt-4 text-base text-slate-400 font-light">
            Stop waiting weeks or spending thousands on software developers. Userspark is built to launch immediately.
          </p>
        </div>

        {/* Timeline Desktop/Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          
          {/* Connecting line on desktop */}
          <div className="hidden md:block absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-rose-500/30 z-0" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative flex flex-col items-center md:items-start text-center md:text-left z-10 group"
              >
                {/* Step Circle & Icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 border-2 border-white/10 flex items-center justify-center text-white shadow-xl group-hover:border-purple-500 group-hover:scale-105 transition-all duration-300">
                    <Icon className="w-7 h-7 text-indigo-400 group-hover:text-purple-300 transition-colors" />
                  </div>
                  
                  {/* Floating Number Badge */}
                  <div className="absolute -top-3.5 -right-3.5 w-7 h-7 rounded-full bg-slate-950 border border-white/10 flex items-center justify-center text-[11px] font-mono font-bold text-slate-400 group-hover:text-white group-hover:border-purple-500 transition-colors">
                    {step.num}
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                  {step.title}
                </h3>
                
                <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                  {step.desc}
                </p>

                {/* Mobile visual connection arrow */}
                {idx < 3 && (
                  <div className="md:hidden my-4 text-purple-500/50 animate-bounce">
                    ↓
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bonus conversion banner below */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-6 sm:p-8 bg-gradient-to-r from-purple-950/40 via-indigo-950/40 to-slate-950 border border-white/10 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white">Need a custom training strategy or integration?</h4>
              <p className="text-xs text-slate-400 mt-0.5">Our engineers will train and set up your entire Jessica agent for free during your demo.</p>
            </div>
          </div>
          <button
            onClick={() => {
              const target = document.querySelector("#funnel");
              if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="px-5 py-3 bg-white hover:bg-slate-100 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer whitespace-nowrap"
          >
            Try Interactive AI Funnel
            <ArrowRight className="w-4 h-4 text-slate-900" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
