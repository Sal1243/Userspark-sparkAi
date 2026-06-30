"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does Jessica work?",
      a: "Jessica is an advanced conversational AI agent. She is powered by custom LLMs fine-tuned specifically for sales qualification and customer service. You train her in under 3 minutes by pasting your website URL or uploading PDFs. Once trained, she handles SMS, WhatsApp, and Web inquiries autonomously, responding to questions and guiding users to book a demo.",
    },
    {
      q: "Can it answer calls?",
      a: "Yes! Userspark features an ultra-low latency AI Voice Agent that hooks directly into your phone number. When prospects call, Jessica answers in a realistic voice, addresses questions on the fly, qualifies the lead, and books appointments on your calendar, or transfers high-value callers to your live team.",
    },
    {
      q: "Does it integrate with CRM?",
      a: "Absolutely. Jessica offers native two-way integrations with HubSpot, Salesforce, GoHighLevel, ActiveCampaign, Zoho, and thousands of other tools via Zapier or raw webhooks. As soon as a conversation is qualified or booked, all details are synchronized instantly.",
    },
    {
      q: "Can it book appointments?",
      a: "Yes. Jessica has calendar-integration support. She connects directly to Cal.com, Calendly, or Google Calendar to scan your real-time slot availability. She prompts users with appropriate times, books meetings in real time, and sends SMS reminders to prevent no-shows.",
    },
    {
      q: "How fast is setup?",
      a: "You can go live in less than 5 minutes. All you need to do is sign up, paste your company guidelines or link, select which channels you want to activate (like SMS or Web widget), and press go. Our engineers also offer hands-on guidance during your free demo.",
    },
  ];

  const handleToggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="relative py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      <div className="absolute top-[40%] right-[-10%] w-80 h-80 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-slate-400 font-light">
            Everything you need to know about setting up Userspark and hiring Jessica as your AI employee.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/5 bg-slate-900/20 hover:border-white/10 transition-all overflow-hidden"
              >
                {/* Header button */}
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-white focus:outline-none focus:text-purple-300 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base flex items-center gap-2.5">
                    <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                    {faq.q}
                  </span>
                  <div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed font-light border-t border-white/5 bg-slate-950/20">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
