"use client";

import { motion } from "framer-motion";
import { Mic, MessageSquare, Calendar, Database, CheckSquare, RefreshCw, ArrowRight } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "AI Voice Agent",
      desc: "Instant low-latency phone answering. Jessica fields inbound calls, qualifies needs, and books appointments on the phone using humanlike voice parameters.",
      icon: Mic,
      color: "from-purple-500 to-indigo-500",
      bgLight: "bg-purple-500/10",
      borderGlow: "group-hover:border-purple-500/30",
    },
    {
      title: "WhatsApp Automation",
      desc: "Engage prospects instantly on the world's most popular messaging channel. Provide interactive answers, pictures, and schedule booking links directly inside WhatsApp.",
      icon: MessageSquare,
      color: "from-emerald-500 to-teal-500",
      bgLight: "bg-emerald-500/10",
      borderGlow: "group-hover:border-emerald-500/30",
    },
    {
      title: "Appointment Booking",
      desc: "Direct calendar synchronization. Jessica instantly scans your availability and schedules meetings into Google Calendar, Cal.com, or Calendly with zero scheduling friction.",
      icon: Calendar,
      color: "from-blue-500 to-indigo-500",
      bgLight: "bg-blue-500/10",
      borderGlow: "group-hover:border-blue-500/30",
    },
    {
      title: "CRM Integration",
      desc: "Sync conversations and tags instantly to HubSpot, Salesforce, GoHighLevel, or any custom database via webhooks. Keep your existing sales pipeline 100% updated.",
      icon: Database,
      color: "from-cyan-500 to-blue-500",
      bgLight: "bg-cyan-500/10",
      borderGlow: "group-hover:border-cyan-500/30",
    },
    {
      title: "Lead Qualification",
      desc: "Jessica automatically filters out spam and window-shoppers based on your custom criteria (e.g. budget, timeframe, intent) before booking a demo.",
      icon: CheckSquare,
      color: "from-amber-500 to-orange-500",
      bgLight: "bg-amber-500/10",
      borderGlow: "group-hover:border-amber-500/30",
    },
    {
      title: "Automated Follow Ups",
      desc: "Never let a lead cold down. If a user quits during the conversation, Jessica follows up automatically on SMS or email to guide them back to the finish line.",
      icon: RefreshCw,
      color: "from-pink-500 to-rose-500",
      bgLight: "bg-pink-500/10",
      borderGlow: "group-hover:border-pink-500/30",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    },
  };

  return (
    <section id="features" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
            Autonomous Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Designed for Instant Conversation Conversion
          </h2>
          <p className="mt-4 text-base text-slate-400 font-light">
            Everything you need to capture, qualify, nurture, and book prospects automatically without lifting a single finger.
          </p>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`relative group rounded-3xl border border-white/5 bg-slate-900/40 p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 flex flex-col justify-between ${feat.borderGlow}`}
              >
                {/* Micro-glow highlight */}
                <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-white/30 transition-all duration-300" />
                
                <div>
                  {/* Icon Area */}
                  <div className={`w-12 h-12 rounded-2xl ${feat.bgLight} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-indigo-400 group-hover:text-purple-300 transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-200">
                    {feat.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed font-light">
                    {feat.desc}
                  </p>
                </div>

                {/* Optional action text */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-xs text-indigo-400 font-semibold group-hover:text-purple-300 transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
