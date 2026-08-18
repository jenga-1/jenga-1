import type { ProjectStatus } from "@/types/portfolio";

type ProjectStatusProps = {
  status: ProjectStatus;
};

const STATUS_STYLES = {
  development: {
    text: "text-neon-yellow",
    border: "border-neon-yellow/25",
    background: "bg-neon-yellow/[0.035]",
    dot: "bg-neon-yellow",
  },

  stable: {
    text: "text-neon-green",
    border: "border-neon-green/25",
    background: "bg-neon-green/[0.035]",
    dot: "bg-neon-green",
  },

  live: {
    text: "text-neon-cyan",
    border: "border-neon-cyan/25",
    background: "bg-neon-cyan/[0.035]",
    dot: "bg-neon-cyan",
  },

  archived: {
    text: "text-white/40",
    border: "border-white/10",
    background: "bg-white/[0.02]",
    dot: "bg-white/30",
  },
} as const;

export function ProjectStatus({ status }: ProjectStatusProps) {
  const styles = STATUS_STYLES[status];

  return (
    <div
      className={`
        inline-flex
        items-center
        gap-2
        rounded-md
        border
        px-2.5
        py-1.5
        font-mono
        text-[9px]
        ${styles.text}
        ${styles.border}
        ${styles.background}
      `}
    >
      <span className="relative flex size-1.5">
        <span
          className={`
            absolute
            inline-flex
            size-full
            rounded-full
            opacity-40
            motion-safe:animate-ping
            ${styles.dot}
          `}
        />

        <span
          className={`
            relative
            inline-flex
            size-1.5
            rounded-full
            ${styles.dot}
          `}
        />
      </span>

      {status.toUpperCase()}
    </div>
  );
}
