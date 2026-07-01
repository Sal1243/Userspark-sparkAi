"use client";

import { Sparkles } from "lucide-react";

export function JessicaAvatar({
  size = 56,
  showOnline = true,
  className = "",
}: {
  size?: number;
  showOnline?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative grid shrink-0 place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* pulsing aura */}
      <span
        className="absolute inset-0 rounded-full bg-violet-500/30 blur-md"
        style={{ animation: "pulseGlow 3s ease-in-out infinite" }}
      />
      {/* rotating gradient ring */}
      <span
        className="absolute -inset-[3px] rounded-full opacity-90"
        style={{
          background:
            "conic-gradient(from 0deg, #a78bfa, #6366f1, #22d3ee, #d946ef, #a78bfa)",
          animation: "spinSlow 8s linear infinite",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))",
          WebkitMask:
            "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))",
        }}
      />
      {/* core */}
      <span
        className="relative grid place-items-center overflow-hidden rounded-full bg-gradient-to-br from-violet-500 via-indigo-600 to-violet-700 ring-1 ring-white/20"
        style={{ width: size, height: size }}
      >
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_55%)]" />
        <Sparkles
          className="relative text-white"
          style={{ width: size * 0.4, height: size * 0.4 }}
          strokeWidth={2}
        />
      </span>
      {/* online dot */}
      {showOnline ? (
        <span className="absolute -bottom-0.5 -right-0.5 grid place-items-center">
          <span className="relative grid h-3.5 w-3.5 place-items-center rounded-full bg-emerald-400 ring-2 ring-[#0b0e1d]">
            <span className="absolute inset-0 rounded-full bg-emerald-400/70 [animation:pingSoft_1.8s_ease-out_infinite]" />
          </span>
        </span>
      ) : null}
    </div>
  );
}
