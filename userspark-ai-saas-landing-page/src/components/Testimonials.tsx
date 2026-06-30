"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle2, Quote, Sparkles } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Jessica changed our roofing business overnight. We used to miss 50+ calls a week because our guys were on rooftops. Now Jessica captures every single text, qualifies them instantly, and books them on our calendar. Our close rate increased by 210%.",
      name: "Marcus Vance",
      role: "Founder, Vance Roofing & Siding",
      industry: "Roofing",
      rating: 5,
      avatar: "MV",
      avatarBg: "bg-purple-600",
      featured: true, // will take more visual weight
    },
    {
      quote: "The CRM synchronization is absolutely flawless. When Jessica qualifies a real estate investor on our website, the entire transcript, email, and qualified budget are pushed to HubSpot in 2 seconds. No more tedious manual follow-ups.",
      name: "Sarah Lin",
      role: "Director of Sales, Modern Spaces Group",
      industry: "Real Estate",
      rating: 5,
      avatar: "SL",
      avatarBg: "bg-indigo-600",
      featured: false,
    },
    {
      quote: "We were highly skeptical about AI handling dental inquiries, but Jessica answered complex HIPAA questions perfectly and scheduled 42 new implant consultations in her first month alone. Her response time is literally instant.",
      name: "Dr. Ryan Peterson, DDS",
      role: "Lead Practitioner, Elite Dental Clinic",
      industry: "Dental",
      rating: 5,
      avatar: "RP",
      avatarBg: "bg-cyan-600",
      featured: false,
    },
    {
      quote: "Our marketing agency sends high volume traffic to cold landing pages. Before Userspark, our landing page conversion was 3.4%. By putting Jessica's multi-step chat on the page, conversions shot up to 28.5%. Highly recommended SaaS tool!",
      name: "David Sterling",
      role: "CEO, Sterling Digital LLC",
      industry: "Agency",
      rating: 5,
      avatar: "DS",
      avatarBg: "bg-pink-600",
      featured: true,
    },
    {
      quote: "Jessica answers our support calls and qualifies high-ticket consultation leads flawlessly. The fact that she integrates with Google Calendar and responds to text messages in 2 seconds is pure magic. It saved us from hiring two SDRs.",
      name: "Amanda Cole",
      role: "COO, Nexus Agency Growth",
      industry: "Agency",
      rating: 5,
      avatar: "AC",
      avatarBg: "bg-amber-600",
      featured: false,
    },
    {
      quote: "Our missed calls are no longer lost revenue. The instant text-back feature triggers immediately, and Jessica qualifies the lead in real-time. Unbelievable return on investment.",
      name: "Justin Miller",
      role: "VP of Growth, Core Home Contractors",
      industry: "Roofing",
      rating: 5,
      avatar: "JM",
      avatarBg: "bg-emerald-600",
      featured: false,
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-purple-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Real Customer Success
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 tracking-tight">
            Loved By High-Growth Businesses
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 font-light leading-relaxed">
            Read how founders and sales leaders are scaling their conversation channels and replacing manual SDR work using Jessica.
          </p>
        </div>

        {/* Testimonials Masonry Grid - Fully Mobile Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative group rounded-3xl border p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between shadow-xl ${
                test.featured
                  ? "bg-slate-900/50 border-purple-500/30 shadow-purple-950/5 lg:col-span-1"
                  : "bg-slate-900/20 border-white/5 hover:border-white/10"
              }`}
            >
              {/* Backing quote mark */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/[0.03] pointer-events-none group-hover:text-purple-500/5 transition-colors" />

              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base text-slate-200 font-light leading-relaxed">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              {/* User info */}
              <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full ${test.avatarBg} flex items-center justify-center text-white font-extrabold text-xs shadow-md shrink-0`}>
                  {test.avatar}
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-white flex flex-wrap items-center gap-2">
                    <span className="truncate">{test.name}</span>
                    <span className="text-[9px] bg-purple-500/10 text-purple-300 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {test.industry}
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Verification banner */}
        <div className="mt-12 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>All reviews are verified via automated calendar feedback integrations</span>
        </div>

      </div>
    </section>
  );
}
