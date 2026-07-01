"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { type ReactNode } from "react";
import { useBooking } from "./BookingProvider";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070f]";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 bg-[length:200%_auto] text-white px-6 py-3.5 shadow-[0_18px_45px_-15px_rgba(124,58,237,0.85)] hover:bg-[position:100%_0] hover:shadow-[0_22px_55px_-15px_rgba(124,58,237,1)]",
  secondary:
    "glass-strong text-white px-6 py-3.5 hover:bg-white/10 hover:-translate-y-0.5",
  ghost: "text-slate-200 px-4 py-2 hover:text-white hover:bg-white/5",
};

export function CtaButton({
  children,
  variant = "primary",
  className = "",
  href,
  withIcon = true,
  onClick,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
  withIcon?: boolean;
  onClick?: () => void;
}) {
  const { open } = useBooking();

  const icon =
    variant === "primary" ? (
      <CalendarCheck className="h-4 w-4" />
    ) : (
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    );

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {withIcon ? icon : null}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={() => {
        onClick?.();
        open();
      }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {content}
    </motion.button>
  );
}
