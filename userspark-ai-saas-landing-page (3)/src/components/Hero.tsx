"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  CalendarCheck,
  CalendarPlus,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CtaButton } from "./CtaButton";
import { useBooking } from "./BookingProvider";
import { JessicaAvatar } from "./JessicaAvatar";
import { Stars } from "./primitives";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Types & data                                                        */
/* ------------------------------------------------------------------ */
type Sender = "jessica" | "lead" | "system";
type Msg = { id: number; sender: Sender; text: string };

type DemoStep =
  | { type: "jessica"; text: string }
  | { type: "lead"; text: string }
  | { type: "event"; text: string };

const SCRIPT: DemoStep[] = [
  {
    type: "jessica",
    text: "Hi 👋 I'm Jessica from Userspark. I can help you convert more leads automatically.",
  },
  { type: "lead", text: "Awesome — can you call me back tomorrow?" },
  {
    type: "jessica",
    text: "Done ✅ You're booked for tomorrow at 2:00 PM. A calendar invite is on its way!",
  },
  { type: "event", text: "Lead qualified · Appointment booked" },
];

type Reply = { text: string; cta?: boolean };

function getReply(input: string): Reply {
  const t = input.toLowerCase();
  if (/(book|demo|appointment|schedule|meet|call back|callback)/.test(t))
    return {
      text: "Love it! 📅 I can set that up right now. Want me to book you a free 20-min demo?",
      cta: true,
    };
  if (/(price|pricing|cost|how much|plan|subscription|afford)/.test(t))
    return {
      text: "Great question! Plans scale with your lead volume — the quickest way to see exact pricing for you is a quick demo. Shall I book one?",
      cta: true,
    };
  if (/(how|work|works|what.*do|feature|do\b)/.test(t))
    return {
      text: "I connect to your website, WhatsApp & phone — then answer questions, qualify leads, and book appointments 24/7, no staff needed. Want to see it live?",
      cta: true,
    };
  if (/(integrat|crm|hubspot|zapier|connect|sync)/.test(t))
    return {
      text: "Yes! I sync with HubSpot, GoHighLevel, Pipedrive, Zapier & more — every lead flows straight into your CRM. 🔄",
    };
  if (/(voice|answer|phone|ring|inbound)/.test(t))
    return {
      text: "Yep — my AI Voice Agent answers calls in natural voice and books them straight to your calendar, day or night. 📞",
      cta: true,
    };
  if (/(whats|whatsapp|sms|message|text)/.test(t))
    return {
      text: "I reply on WhatsApp & SMS the second a lead reaches out — with context-aware answers, 24/7. 💬",
    };
  if (/(hi|hello|hey|yo|sup|gm)\b/.test(t))
    return {
      text: "Hey there! 👋 I'm Jessica. Ask me anything about automating your leads — or say “book” and I'll set up a demo.",
    };
  return {
    text: "Good one! I capture, qualify & book your leads automatically around the clock. Want me to book you a quick demo to show you how?",
    cta: true,
  };
}

type Quick =
  | { label: string; kind: "send"; q: string }
  | { label: string; kind: "book" };

const QUICK: Quick[] = [
  { label: "How does it work?", kind: "send", q: "How does this work?" },
  { label: "Can it book calls?", kind: "send", q: "Can you answer calls?" },
  { label: "Pricing?", kind: "send", q: "What does it cost?" },
  { label: "Book a demo", kind: "book" },
];

/* ------------------------------------------------------------------ */
/* Typewriter — types out the active message only                      */
/* ------------------------------------------------------------------ */
function Typewriter({
  text,
  active,
  speed = 14,
  onDone,
}: {
  text: string;
  active: boolean;
  speed?: number;
  onDone?: () => void;
}) {
  const [n, setN] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    setN(active ? 0 : text.length);
  }, [active, text]);

  useEffect(() => {
    if (!active) return;
    if (n >= text.length) {
      doneRef.current?.();
      return;
    }
    const t = setTimeout(() => setN((c) => c + 1), speed);
    return () => clearTimeout(t);
  }, [n, active, text, speed]);

  return (
    <>
      {text.slice(0, n)}
      {active && n < text.length ? (
        <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-violet-200 align-text-bottom animate-pulse" />
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* JessicaChat                                                         */
/* ------------------------------------------------------------------ */
function JessicaChat() {
  const { open } = useBooking();

  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [animatingId, setAnimatingId] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);
  const [input, setInput] = useState("");

  const idRef = useRef(0);
  const demoIdx = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const addMsg = useCallback((sender: Sender, text: string) => {
    const id = ++idRef.current;
    setMessages((m) => [...m, { id, sender, text }]);
    return id;
  }, []);

  /* Auto-running demo loop until the visitor interacts */
  useEffect(() => {
    if (interacted) return;
    const typeDuration = (s: string) => s.length * 14 + 700;

    const runNext = () => {
      if (demoIdx.current >= SCRIPT.length) {
        const t = setTimeout(() => {
          setMessages([]);
          setAnimatingId(null);
          demoIdx.current = 0;
          const t2 = setTimeout(runNext, 450);
          timers.current.push(t2);
        }, 3200);
        timers.current.push(t);
        return;
      }
      const step = SCRIPT[demoIdx.current];
      demoIdx.current += 1;

      if (step.type === "jessica") {
        setTyping(true);
        const t = setTimeout(() => {
          setTyping(false);
          const id = addMsg("jessica", step.text);
          setAnimatingId(id);
          const t2 = setTimeout(runNext, typeDuration(step.text));
          timers.current.push(t2);
        }, 950);
        timers.current.push(t);
      } else if (step.type === "lead") {
        addMsg("lead", step.text);
        const t = setTimeout(runNext, 1100);
        timers.current.push(t);
      } else {
        addMsg("system", step.text);
        const t = setTimeout(runNext, 2600);
        timers.current.push(t);
      }
    };

    const start = setTimeout(runNext, 700);
    timers.current.push(start);
    return clearTimers;
  }, [interacted, addMsg, clearTimers]);

  /* keep scrolled to bottom */
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, animatingId]);

  const respond = useCallback(
    (text: string, delay = 850) => {
      setTyping(true);
      const t = setTimeout(() => {
        setTyping(false);
        const id = addMsg("jessica", text);
        setAnimatingId(id);
      }, delay);
      timers.current.push(t);
    },
    [addMsg]
  );

  const handleSend = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      setInteracted(true);
      clearTimers();
      setTyping(false);
      setAnimatingId(null);
      addMsg("lead", text);
      setInput("");

      const reply = getReply(text);
      respond(reply.text);
      if (reply.cta) {
        const t = setTimeout(() => {
          addMsg("system", "✨ Tap below to confirm your demo");
        }, 850 + reply.text.length * 14 + 500);
        timers.current.push(t);
      }
    },
    [typing, clearTimers, addMsg, respond]
  );

  const handleQuick = useCallback(
    (q: Quick) => {
      if (q.kind === "book") {
        open();
        return;
      }
      handleSend(q.q);
    },
    [open, handleSend]
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <div className="relative">
      {/* glow */}
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_70%_20%,rgba(124,58,237,0.35),transparent_60%)] blur-2xl" />

      {/* main chat card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        className="relative overflow-hidden rounded-[1.75rem] glass-strong p-1.5 shadow-[0_40px_120px_-30px_rgba(124,58,237,0.7)]"
      >
        {/* header */}
        <div className="flex items-center gap-3 rounded-[1.4rem] rounded-b-none bg-white/[0.03] px-4 py-3.5">
          <JessicaAvatar size={44} />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white">Jessica</p>
            <p className="flex items-center gap-1.5 text-xs text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {typing ? "typing…" : "Online · try messaging me"}
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-violet-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-200 ring-1 ring-violet-400/30">
            <Sparkles className="h-3 w-3" /> AI
          </span>
        </div>

        {/* messages */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex h-[290px] flex-col gap-2.5 overflow-y-auto rounded-[1.4rem] rounded-t-none px-3.5 py-4 sm:px-4"
        >
          {messages.map((m) =>
            m.sender === "system" ? (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto mt-1 flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300 ring-1 ring-emerald-400/20"
              >
                <ShieldCheck className="h-3 w-3" />
                {m.text}
              </motion.div>
            ) : (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex ${
                  m.sender === "lead" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug sm:text-[13.5px] ${
                    m.sender === "lead"
                      ? "rounded-br-md bg-white/10 text-white"
                      : "rounded-bl-md bg-gradient-to-br from-violet-600/90 to-indigo-600/90 text-white shadow-[0_8px_24px_-10px_rgba(124,58,237,0.9)]"
                  }`}
                >
                  {m.sender === "jessica" && m.id === animatingId ? (
                    <Typewriter
                      text={m.text}
                      active
                      onDone={() => setAnimatingId(null)}
                    />
                  ) : (
                    m.text
                  )}
                </div>
              </motion.div>
            )
          )}

          <AnimatePresence>
            {typing ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-3">
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-300" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-300" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-300" />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* quick replies */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-3.5 pb-2 pt-1 sm:px-4">
          {QUICK.map((q) => (
            <button
              key={q.label}
              onClick={() => handleQuick(q)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                q.kind === "book"
                  ? "border-violet-400/40 bg-violet-500/20 text-violet-100 hover:bg-violet-500/30"
                  : "border-white/10 bg-white/5 text-slate-200 hover:border-violet-400/40 hover:bg-violet-500/15 hover:text-white"
              }`}
            >
              {q.kind === "book" ? (
                <span className="flex items-center gap-1">
                  <CalendarCheck className="h-3 w-3" /> {q.label}
                </span>
              ) : (
                q.label
              )}
            </button>
          ))}
        </div>

        {/* live input */}
        <form
          onSubmit={onSubmit}
          className="flex items-center gap-2 rounded-[1.4rem] rounded-t-none border-t border-white/5 px-3.5 py-3 sm:px-4"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message Jessica…"
            aria-label="Message Jessica"
            className="flex-1 rounded-full bg-white/5 px-4 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none transition focus:bg-white/[0.08] focus:ring-2 focus:ring-violet-500/30 sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white transition hover:scale-105 active:scale-95"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </motion.div>

      {/* floating notification cards */}
      <FloatCard
        className="absolute -left-6 top-20 sm:-left-12"
        icon={<Zap className="h-3.5 w-3.5 text-violet-300" />}
        title="Replied in 3.2s"
        subtitle="Avg response time"
        delay="0.8s"
        anim="animate-float-slow"
      />
      <FloatCard
        className="absolute -right-3 top-4 sm:-right-8"
        icon={<CalendarPlus className="h-3.5 w-3.5 text-emerald-300" />}
        title="Appointment booked"
        subtitle="Tomorrow · 2:00 PM"
        delay="1.4s"
        anim="animate-float"
      />
    </div>
  );
}

function FloatCard({
  className,
  icon,
  title,
  subtitle,
  delay,
  anim,
}: {
  className?: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  delay: string;
  anim: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: parseFloat(delay) + 0.6 }}
      className={`absolute hidden sm:block ${className}`}
    >
      <div
        className={`flex items-center gap-2.5 rounded-2xl glass-strong px-3.5 py-2.5 shadow-xl ${anim}`}
        style={{ animationDelay: delay }}
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
          {icon}
        </span>
        <div className="leading-tight">
          <p className="text-xs font-semibold text-white">{title}</p>
          <p className="text-[10px] text-slate-400">{subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex max-w-6xl flex-col items-center gap-14 px-5 pb-20 pt-32 sm:pt-36 lg:flex-row lg:gap-10 lg:pb-24 lg:pt-40"
    >
      {/* Left */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex-1 text-center lg:text-left"
      >
        <motion.div variants={item} className="flex justify-center lg:justify-start">
          <a
            href="#features"
            className="group inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            <span className="flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-200">
              <Sparkles className="h-3 w-3" /> New
            </span>
            AI Voice Agent is live
            <span className="text-slate-400 transition group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 text-balance text-[2.1rem] font-semibold leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Your AI Employee That{" "}
          <span className="text-gradient">Never Misses A Lead</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0"
        >
          Userspark helps businesses automate conversations, qualify leads, and
          book appointments 24/7 using AI. Meet{" "}
          <span className="font-medium text-slate-200">Jessica</span> — your
          always-on sales assistant.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
        >
          <CtaButton variant="primary" className="w-full px-7 py-4 text-[15px] sm:w-auto">
            Book Free Demo
          </CtaButton>
          <CtaButton
            variant="secondary"
            href="#how"
            withIcon={false}
            className="w-full px-6 py-4 text-[15px] sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10">
                <Play className="h-3 w-3 fill-white text-white" />
              </span>
              See How It Works
            </span>
          </CtaButton>
        </motion.div>

        {/* trust row */}
        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
        >
          <div className="flex -space-x-2.5">
            {[
              "from-violet-500 to-indigo-600",
              "from-cyan-500 to-blue-600",
              "from-fuchsia-500 to-pink-600",
              "from-emerald-500 to-teal-600",
              "from-amber-500 to-orange-600",
            ].map((g, i) => (
              <span
                key={i}
                className={`h-8 w-8 rounded-full bg-gradient-to-br ${g} ring-2 ring-[#06070f]`}
              />
            ))}
          </div>
          <div className="text-center sm:text-left">
            <Stars className="justify-center sm:justify-start" />
            <p className="mt-1 text-xs text-slate-400">
              Trusted by <span className="font-semibold text-white">500+</span>{" "}
              growing teams
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Right */}
      <div className="relative w-full max-w-md flex-1">
        <JessicaChat />

        {/* revenue pill */}
        <motion.div
          initial={{ opacity: 0, x: 20, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="absolute -bottom-6 left-2 flex animate-float-slow items-center gap-3 rounded-2xl glass-strong px-4 py-3 shadow-xl sm:-left-10"
          style={{ animationDelay: "0.4s" }}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/20">
            <TrendingUp className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">+3.1× bookings</p>
            <p className="text-[10px] text-slate-400">vs. last month</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
