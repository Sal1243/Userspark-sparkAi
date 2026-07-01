"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal, SectionHeading, Stars } from "./primitives";

type Review = {
  name: string;
  company: string;
  initials: string;
  accent: string;
  quote: string;
};

const REVIEWS: Review[] = [
  {
    name: "Marcus Bell",
    company: "Summit Roofing Co.",
    initials: "MB",
    accent: "from-violet-500 to-indigo-600",
    quote:
      "Jessica books jobs while we sleep. We went from missing 60% of calls to closing nearly every lead that comes in.",
  },
  {
    name: "Priya Nair",
    company: "Vertex Realty",
    initials: "PN",
    accent: "from-cyan-500 to-blue-600",
    quote:
      "Our response time dropped from hours to seconds. Buyers actually comment on how fast we reply now.",
  },
  {
    name: "Dr. Elena Frost",
    company: "Northside Dental",
    initials: "EF",
    accent: "from-emerald-500 to-teal-600",
    quote:
      "Appointments fill themselves. The front desk finally has breathing room and our no-shows are way down.",
  },
  {
    name: "Jake Romero",
    company: "Lumen Agency",
    initials: "JR",
    accent: "from-fuchsia-500 to-pink-600",
    quote:
      "We qualified 3× more leads this quarter without hiring. Jessica pays for herself ten times over.",
  },
  {
    name: "Sofia Marchetti",
    company: "BrightHome Solar",
    initials: "SM",
    accent: "from-amber-500 to-orange-600",
    quote:
      "The WhatsApp automation alone transformed our pipeline. It feels like having a 24/7 sales team.",
  },
  {
    name: "David Okafor",
    company: "Apex HVAC",
    initials: "DO",
    accent: "from-rose-500 to-red-600",
    quote:
      "Setup took an afternoon. By the next morning Jessica had already booked four appointments.",
  },
];

function Avatar({ r }: { r: Review }) {
  return (
    <span
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br ${r.accent} text-base font-semibold text-white ring-2 ring-white/10`}
    >
      {r.initials}
    </span>
  );
}

const slideVariants: Variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 70 : -70, opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -70 : 70, opacity: 0, scale: 0.96 }),
};

export function Testimonials() {
  const count = REVIEWS.length;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + count) % count);
    },
    [count]
  );

  const goTo = useCallback(
    (i: number) => {
      setDir(i > index ? 1 : -1);
      setIndex(i);
    },
    [index]
  );

  /* autoplay */
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % count);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, count]);

  /* keyboard nav */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  const active = REVIEWS[index];

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Loved by teams that{" "}
              <span className="text-gradient">hate missing leads</span>
            </>
          }
          description="Join hundreds of businesses letting Jessica handle their conversations day and night."
        />
        <Reveal delay={0.1}>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Stars />
            <p className="text-sm text-slate-400">
              <span className="font-semibold text-white">4.9/5</span> from 500+
              reviews
            </p>
          </div>
        </Reveal>

        {/* carousel */}
        <Reveal delay={0.12} className="mt-12">
          <div
            className="relative mx-auto max-w-2xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onKeyDown={onKeyDown}
            role="group"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
            tabIndex={0}
          >
            <div className="relative flex items-center">
              {/* prev arrow (desktop) */}
              <button
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="absolute -left-2 z-10 hidden h-11 w-11 -translate-x-1/2 place-items-center rounded-full glass-strong text-white transition hover:-translate-y-0.5 hover:bg-white/10 md:grid lg:-left-16"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* stage */}
              <div className="relative min-h-[260px] w-full overflow-hidden sm:min-h-[230px]">
                {/* glow */}
                <div className="pointer-events-none absolute -top-10 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-violet-500/15 blur-3xl" />
                <AnimatePresence custom={dir} mode="wait">
                  <motion.figure
                    key={index}
                    custom={dir}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex flex-col items-center rounded-3xl glass-strong px-6 py-8 text-center sm:px-10"
                  >
                    <Quote className="h-9 w-9 text-violet-400/60" />
                    <blockquote className="mt-4 text-pretty text-lg leading-relaxed text-slate-100 sm:text-xl">
                      &ldquo;{active.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <Avatar r={active} />
                      <div className="text-left">
                        <p className="text-sm font-semibold text-white">
                          {active.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {active.company}
                        </p>
                      </div>
                      <Stars className="ml-1" />
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              {/* next arrow (desktop) */}
              <button
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="absolute -right-2 z-10 hidden h-11 w-11 translate-x-1/2 place-items-center rounded-full glass-strong text-white transition hover:-translate-y-0.5 hover:bg-white/10 md:grid lg:-right-16"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* dots + mobile arrows */}
            <div className="mt-7 flex items-center justify-center gap-4">
              <button
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid h-9 w-9 place-items-center rounded-full glass text-white transition hover:bg-white/10 md:hidden"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {REVIEWS.map((r, i) => (
                  <button
                    key={r.name}
                    onClick={() => goTo(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index
                        ? "w-7 bg-violet-400"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid h-9 w-9 place-items-center rounded-full glass text-white transition hover:bg-white/10 md:hidden"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
