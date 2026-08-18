type OnlineStatusProps = {
  label: string;
};

export function OnlineStatus({
  label,
}: OnlineStatusProps) {
  return (
    <div
      className="
        mt-3
        inline-flex
        items-center
        gap-2
        rounded-md
        border
        border-neon-green/40
        bg-neon-green/10
        px-3
        py-1.5
        font-mono
        text-xs
        text-neon-green
        shadow-[0_0_16px_rgba(0,255,156,0.08)]
      "
    >
      <span className="relative flex size-2">
        <span
          className="
            absolute
            inline-flex
            size-full
            rounded-full
            bg-neon-green
            opacity-50
            motion-safe:animate-ping
          "
        />

        <span
          className="
            relative
            inline-flex
            size-2
            rounded-full
            bg-neon-green
          "
        />
      </span>

      {label}
    </div>
  );
}