import type { ProjectAccent } from "@/types/portfolio";

export const PROJECT_THEMES = {
  pink: {
    color: "#ff4da6",

    text: "text-[#ff4da6]",

    softText: "text-[#ff8acb]",

    border: "border-neon-pink/30",

    strongBorder: "border-neon-pink/50",

    background: "bg-neon-pink/[0.035]",

    glow: "shadow-[0_0_60px_rgba(255,0,255,0.10)]",

    subtleGlow: "shadow-[0_0_30px_rgba(255,0,255,0.06)]",

    dot: "bg-neon-pink",

    gradient: "from-neon-pink/15 via-neon-purple/[0.05] to-transparent",
  },

  cyan: {
    color: "#00e5ff",

    text: "text-neon-cyan",

    softText: "text-cyan-300",

    border: "border-neon-cyan/30",

    strongBorder: "border-neon-cyan/50",

    background: "bg-neon-cyan/[0.035]",

    glow: "shadow-[0_0_60px_rgba(0,229,255,0.10)]",

    subtleGlow: "shadow-[0_0_30px_rgba(0,229,255,0.06)]",

    dot: "bg-neon-cyan",

    gradient: "from-neon-cyan/15 via-neon-purple/[0.05] to-transparent",
  },

  green: {
    color: "#00ff9c",

    text: "text-neon-green",

    softText: "text-emerald-300",

    border: "border-neon-green/30",

    strongBorder: "border-neon-green/50",

    background: "bg-neon-green/[0.035]",

    glow: "shadow-[0_0_60px_rgba(0,255,156,0.09)]",

    subtleGlow: "shadow-[0_0_30px_rgba(0,255,156,0.05)]",

    dot: "bg-neon-green",

    gradient: "from-neon-green/15 via-neon-cyan/[0.04] to-transparent",
  },
} as const satisfies Record<
  ProjectAccent,
  {
    color: string;
    text: string;
    softText: string;
    border: string;
    strongBorder: string;
    background: string;
    glow: string;
    subtleGlow: string;
    dot: string;
    gradient: string;
  }
>;
