"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { CtaButton } from "./CtaButton";
import { Reveal, SectionHeading } from "./primitives";

const FAQS = [
  {
    q: "How does Jessica work?",
    a: "Jessica is an AI sales assistant trained on your business. She connects to your channels — website chat, WhatsApp, SMS, and phone — and handles every conversation end to end: answering questions, qualifying leads, and booking appointments, 24/7.",
  },
  {
    q: "Can it answer calls?",
    a: "Yes. Jessica's AI Voice Agent answers inbound calls in natural, human-like voice, captures the caller's details, and can book them straight into your calendar — no hold music, no missed calls after hours.",
  },
  {
    q: "Does it integrate with my CRM?",
    a: "Absolutely. Jessica pushes every contact, note, and booking into your CRM automatically. We support HubSpot, GoHighLevel, Pipedrive, Zapier, and custom webhooks out of the box.",
  },
  {
    q: "Can it book appointments?",
    a: "That's her specialty. Jessica syncs with your calendar in real time and finds the best available slot for each lead — then sends confirmations and reminders automatically. No more back-and-forth.",
  },
  {
    q: "How fast is setup?",
    a: "Most teams are live in under a day. Connect your channels, answer a few questions to train Jessica, and she starts handling conversations immediately. We'll guide you through every step on your onboarding call.",
  },
];

function FaqItem({
  item,
  open,
  onToggle,
  index,
}: {
  item: { q: string; a: string };
  open: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.05}>
      <div
        className={`overflow-hidden rounded-2xl transition-colors duration-300 ${
          open ? "glass-strong" : "glass"
        }`}
      >
        <button
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
          aria-expanded={open}
        >
          <span className="text-[15px] font-medium text-white sm:text-base">
            {item.q}
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${
              open
                ? "bg-violet-500 text-white"
                : "bg-white/5 text-slate-300 ring-1 ring-white/10"
            }`}
          >
            <Plus className="h-4 w-4" />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:px-6 sm:text-[15px]">
                {item.a}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions? <span className="text-gradient">Answered.</span>
            </>
          }
          description="Everything you need to know about putting Jessica to work."
        />

        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl glass-strong px-6 py-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-semibold text-white">
                Still have questions?
              </p>
              <p className="text-sm text-slate-400">
                See Jessica in action on a personalized demo.
              </p>
            </div>
            <CtaButton variant="primary">Book Free Demo</CtaButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
