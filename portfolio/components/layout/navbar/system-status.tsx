type SystemStatusProps = {
  label: string;
};

const WAVE = [
  "h-1.5",
  "h-3",
  "h-2",
  "h-4",
  "h-2.5",
  "h-3.5",
  "h-2",
];

export function SystemStatus({
  label,
}: SystemStatusProps) {
  return (
    <div
      className="
        group
        flex
        h-9
        items-center
        gap-2.5
        rounded-lg
        border
        border-neon-green/30
        bg-neon-green/[0.035]
        px-3
        font-mono
        text-[10px]
        font-semibold
        text-neon-green
        shadow-[0_0_20px_rgba(0,255,156,0.05)]
        sm:text-[11px]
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
            shadow-[0_0_9px_rgba(0,255,156,0.8)]
          "
        />
      </span>

      <span className="whitespace-nowrap">
        {label}
      </span>

      <div
        aria-hidden
        className="
          hidden
          h-4
          items-center
          gap-0.5
          lg:flex
        "
      >
        {WAVE.map(
          (height, index) => (
            <span
              key={index}
              className={`
                w-px
                rounded-full
                bg-neon-green/65
                motion-safe:animate-pulse
                ${height}
              `}
            />
          ),
        )}
      </div>
    </div>
  );
}