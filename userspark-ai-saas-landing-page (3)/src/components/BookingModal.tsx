"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  Check,
  Loader2,
  PartyPopper,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

type Status = "idle" | "submitting" | "done";

const TIME_SLOTS = [
  "Today, 4:00 PM",
  "Today, 6:30 PM",
  "Tomorrow, 10:00 AM",
  "Tomorrow, 2:00 PM",
  "Tomorrow, 5:30 PM",
];

export function BookingModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    business: "Agency",
    slot: TIME_SLOTS[3],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Lock body scroll while open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const reset = () => {
    setStatus("idle");
    setForm({
      name: "",
      email: "",
      company: "",
      business: "Agency",
      slot: TIME_SLOTS[3],
    });
    setErrors({});
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 250);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (form.company.trim().length < 2)
      next.company = "Please add your company.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    // Simulated async booking
    setTimeout(() => setStatus("done"), 1100);
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-violet-400/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-violet-500/30";

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={handleClose}
          />

          {/* dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book your free Userspark demo"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl glass-strong shadow-[0_40px_120px_-20px_rgba(124,58,237,0.6)]"
          >
            <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-violet-500/40 blur-3xl" />

            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative px-6 pb-7 pt-7 sm:px-8">
              <AnimatePresence mode="wait">
                {status !== "done" ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200 ring-1 ring-violet-400/30">
                      <Sparkles className="h-3.5 w-3.5" /> Free 20-min demo
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                      Book your demo with Jessica
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-400">
                      See exactly how Jessica captures, qualifies, and books your
                      leads on autopilot.
                    </p>

                    <form onSubmit={onSubmit} className="mt-6 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-slate-300">
                            Full name
                          </label>
                          <input
                            value={form.name}
                            onChange={(e) =>
                              setForm({ ...form, name: e.target.value })
                            }
                            placeholder="Jordan Rivera"
                            className={field}
                            autoComplete="name"
                          />
                          {errors.name ? (
                            <p className="mt-1 text-xs text-rose-400">
                              {errors.name}
                            </p>
                          ) : null}
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-slate-300">
                            Work email
                          </label>
                          <input
                            value={form.email}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                            placeholder="you@company.com"
                            className={field}
                            autoComplete="email"
                          />
                          {errors.email ? (
                            <p className="mt-1 text-xs text-rose-400">
                              {errors.email}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-300">
                          Company
                        </label>
                        <input
                          value={form.company}
                          onChange={(e) =>
                            setForm({ ...form, company: e.target.value })
                          }
                          placeholder="Acme Inc."
                          className={field}
                        />
                        {errors.company ? (
                          <p className="mt-1 text-xs text-rose-400">
                            {errors.company}
                          </p>
                        ) : null}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-slate-300">
                            Business type
                          </label>
                          <select
                            value={form.business}
                            onChange={(e) =>
                              setForm({ ...form, business: e.target.value })
                            }
                            className={`${field} appearance-none`}
                          >
                            {[
                              "Agency",
                              "Real Estate",
                              "Roofing",
                              "Dental",
                              "E-commerce",
                              "Other",
                            ].map((b) => (
                              <option key={b} value={b} className="bg-ink-900">
                                {b}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-slate-300">
                            Preferred time
                          </label>
                          <select
                            value={form.slot}
                            onChange={(e) =>
                              setForm({ ...form, slot: e.target.value })
                            }
                            className={`${field} appearance-none`}
                          >
                            {TIME_SLOTS.map((s) => (
                              <option key={s} value={s} className="bg-ink-900">
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="group relative mt-1 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 bg-[length:200%_auto] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-12px_rgba(124,58,237,0.8)] transition hover:bg-[position:100%_0] disabled:opacity-80"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Booking your slot…
                          </>
                        ) : (
                          <>
                            <CalendarCheck className="h-4 w-4" />
                            Confirm my demo
                          </>
                        )}
                      </button>
                      <p className="text-center text-xs text-slate-500">
                        No credit card required · Cancel anytime
                      </p>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center py-6 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 14,
                        delay: 0.05,
                      }}
                      className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-[0_0_40px_rgba(16,185,129,0.6)]"
                    >
                      <PartyPopper className="h-8 w-8 text-white" />
                    </motion.div>
                    <h3 className="mt-5 text-2xl font-semibold text-white">
                      You&apos;re booked! 🎉
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-slate-400">
                      Thanks {form.name.split(" ")[0] || "there"}! We&apos;ve
                      reserved <span className="text-white">{form.slot}</span>{" "}
                      for your demo. A calendar invite is on its way to{" "}
                      <span className="text-white">{form.email}</span>.
                    </p>
                    <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300 ring-1 ring-emerald-400/20">
                      <Check className="h-4 w-4" />
                      Jessica will personally walk you through the setup.
                    </div>
                    <button
                      onClick={handleClose}
                      className="mt-6 rounded-xl glass px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                    >
                      Done
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
